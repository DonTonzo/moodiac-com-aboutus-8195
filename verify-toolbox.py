import re
from pathlib import Path
from playwright.sync_api import sync_playwright
src = Path('packages/web/src/web/lib/toolbox-translations.ts').read_text() + Path('packages/web/src/web/lib/ai-services-translations.ts').read_text()
keys = sorted({k for k, v in re.findall(r"^\s*'((?:[^'\\]|\\.)+)': '((?:[^'\\]|\\.)+)',", src, re.M) if k != v and len(k) > 12})
fails, errors, n = [], [], 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page()
    pg.route(re.compile(r'^https://(?!localhost).*'), lambda r: r.abort())
    pg.on('pageerror', lambda e: errors.append(str(e)))
    for lang in ['en', 'de', 'el']:
        for theme in ['light', 'dark']:
            for w in [320, 390, 768, 1440]:
                pg.set_viewport_size({'width': w, 'height': 900})
                pg.goto(f'http://localhost:4200/{lang}'); pg.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)', theme)
                for route, scope in [('/ai-toolkit', '.toolbox'), ('/about', '.partners'), ('/ai-toolkit', '.ai-services'), ('/services', '.service-table-section')]:
                    pg.goto(f'http://localhost:4200/{lang}{route}'); pg.wait_for_selector(scope)
                    pg.evaluate('async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,25))}}')
                    pg.wait_for_function(f'()=>[...document.querySelectorAll("{scope} img")].every(e=>e.complete&&e.naturalWidth>0)', timeout=8000)
                    if not pg.evaluate('document.documentElement.scrollWidth<=innerWidth'): fails.append(('overflow', lang, theme, w, route))
                    clipped = pg.locator(f'{scope} b, {scope} span:not(.sr-only), {scope} p, {scope} h2').evaluate_all('(es)=>es.filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=="visible").length')
                    if clipped: fails.append(('clipped', scope, lang, w, clipped))
                    body = pg.inner_text('body')
                    if lang != 'en':
                        leak = [k for k in keys if k in body]
                        if leak: fails.append(('untranslated', lang, route, leak))
                    if scope == '.ai-services':
                        rows = pg.locator('.ai-service').count()
                        if rows != 13: fails.append(('ai rows', rows, lang, route))
                        price = pg.locator('.ai-service-price').first.inner_text()
                        if '€450' not in price and '$500' not in price: fails.append(('price', price))
                    elif scope == '.service-table-section':
                        rows = pg.locator('.service-table tbody tr').count()
                        if rows != 39: fails.append(('table rows', rows, lang))
                        if pg.locator('.service-table-cta').count() != rows: fails.append(('table ctas', lang))
                    elif route == '/ai-toolkit':
                        cards = pg.locator('.tool-card').evaluate_all('(es)=>es.map(e=>[e.href,e.rel,e.target])')
                        if len(cards) != 18 or not all(c[2] == '_blank' and 'noopener' in c[1] for c in cards): fails.append(('cards', len(cards)))
                        if 'Ad ·' in body or 'Werbung' in body or 'Διαφήμιση' in body: fails.append(('ad wording', lang))
                    else:
                        if pg.locator('.partner-card').count() != 2: fails.append(('partners',))
                    n += 1
                    if w in (390, 1440) and (lang, theme) in [('en', 'light'), ('de', 'dark'), ('el', 'dark')]:
                        pg.locator(scope).screenshot(path=f'/home/user/trust-shots/{scope[1:]}-{lang}-{theme}-{w}.png')
    for lang in ['en', 'de', 'el']:
        pg.goto(f'http://localhost:4200/{lang}/start?service=AI%20agent%20or%20automation'); pg.wait_for_timeout(600)
        sel = pg.locator('button[aria-pressed="true"]').all_inner_texts()
        if not any(('automation' in x.lower()) or ('automatisierung' in x.lower()) or ('αυτοματοποίηση' in x.lower()) for x in sel): fails.append(('enquiry preselect', lang, sel))
        pg.goto(f'http://localhost:4200/{lang}/ai-toolkit'); pg.wait_for_selector('.ai-services')
        for cur, want in [('USD', '500'), ('GBP', '380'), ('CHF', '420'), ('EUR', '450')]:
            pg.locator('.currency-current').click(); pg.get_by_role('menuitem', name=cur, exact=True).click(); pg.wait_for_timeout(150)
            got = pg.locator('.ai-service-price').first.inner_text()
            if want not in got or (cur == 'EUR' and '€' not in got) or (cur == 'USD' and '$' not in got) or (cur == 'GBP' and '£' not in got) or (cur == 'CHF' and 'CHF' not in got): fails.append((cur, lang, got))
            if pg.locator('.currency-current').inner_text().replace('⌄','').strip() != {'USD':'$','GBP':'£','CHF':'CHF','EUR':'€'}[cur]: fails.append(('trigger', cur))
            if cur == 'GBP':
                pg.goto(f'http://localhost:4200/{lang}/services'); pg.wait_for_selector('.service-table')
                if '£' not in pg.locator('.service-table-price').first.inner_text(): fails.append(('persist', lang))
                if lang == 'en': pg.locator('.service-table-section').screenshot(path='/home/user/trust-shots/service-table-en-gbp-1440.png')
                pg.goto(f'http://localhost:4200/{lang}/ai-toolkit'); pg.wait_for_selector('.ai-services')
        if lang == 'en': pg.locator('.ai-services').screenshot(path='/home/user/trust-shots/ai-services-en-eur-1440.png')
    b.close()
print('checks', n, 'errors', errors[:3], 'FAILS', len(fails)); [print(' ', f) for f in fails[:20]]
raise SystemExit(1 if fails or errors else 0)
