import json, re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path('/home/user/moodiac/packages/web')
DIST = ROOT / 'dist'
src = (ROOT / 'src/web/lib/trust-translations.ts').read_text()
# English keys whose translation differs (these must never show in DE/EL)
pairs = re.findall(r"^\s*'((?:[^'\\]|\\.)+)': '((?:[^'\\]|\\.)+)',", src, re.M)
en_keys = sorted({k for k, v in pairs if k != v and len(k) > 10 and '{' not in k})
errors, checks, shots, fails = [], 0, [], []

def check(cond, *info):
    if not cond:
        fails.append(info)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1440, 'height': 1000})
    page.route(re.compile(r'^https://(?!localhost).*'), lambda r: r.abort())
    page.emulate_media(reduced_motion='reduce')
    page.on('pageerror', lambda e: errors.append(str(e)))
    for lang in ['en', 'de', 'el']:
        for theme in ['light', 'dark']:
            for width in [320, 390, 768, 1440]:
                page.set_viewport_size({'width': width, 'height': 1000})
                page.goto(f'http://localhost:4200/{lang}')
                page.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)', theme)
                for route in ['', '/about']:
                    page.goto(f'http://localhost:4200/{lang}{route}')
                    page.wait_for_selector('footer')
                    check(page.evaluate('document.documentElement.dataset.theme') == theme, 'theme', lang, theme)
                    # lazy images: scroll through
                    page.evaluate('async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,30))}}')
                    check(page.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'overflow', lang, theme, width, route)
                    scopes = ['.client-logos'] if route == '' else ['.moodiac-timeline', '.team']
                    for scope in scopes:
                        loc = page.locator(scope)
                        check(loc.count() == 1, 'missing', scope, lang)
                        imgs = page.locator(f'{scope} img')
                        n = imgs.count()
                        for i in range(n):
                            imgs.nth(i).scroll_into_view_if_needed()
                        page.wait_for_function(f'()=>[...document.querySelectorAll("{scope} img")].every(e=>e.complete&&e.naturalWidth>0)', timeout=8000)
                        boxes = imgs.evaluate_all('(es)=>es.map(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return {w:r.width,h:r.height,l:r.left,r:r.right,o:+s.opacity,f:s.filter,alt:e.alt}})')
                        for b in boxes:
                            check(b['w'] > 8 and b['h'] > 8 and b['l'] >= -1 and b['r'] <= width + 1 and b['alt'], 'img box', scope, lang, theme, width, b)
                        if scope == '.client-logos':
                            check(n == 9, 'logo count', n)
                            for b in boxes:
                                check(30 <= b['h'] <= 41 and b['o'] > 0.5, 'logo size', lang, theme, width, b)
                                check(('brightness(0)' in b['f']) == (theme == 'light'), 'logo filter', theme, b['f'])
                        if scope == '.moodiac-timeline':
                            check(page.locator('.timeline-list li').count() == 7, 'milestones')
                            check(n == 3, 'archive imgs', n)
                        if scope == '.team':
                            check(n == 2, 'team imgs', n)
                            names = page.locator('.team h3').all_inner_texts()
                            check(names == ['Adonis Fourkiotis', 'Alex Tsiolakis'], 'names', names)
                        clipped = page.locator(f'{scope} h2, {scope} h3, {scope} p, {scope} b, {scope} span, {scope} figcaption, {scope} .button').evaluate_all('(es)=>es.filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=="visible").length')
                        check(clipped == 0, 'clipped', scope, lang, width)
                    # footer socials
                    soc = page.locator('footer .footer-social a').evaluate_all('(es)=>es.map(e=>({h:e.href,r:e.rel,t:e.target,l:e.getAttribute("aria-label")||e.textContent.trim()}))')
                    check(len(soc) == 2 and all('noopener' in s['r'] and 'me' in s['r'].split() and s['t'] == '_blank' and s['l'] for s in soc), 'socials', soc)
                    check({s['h'] for s in soc} == {'https://www.instagram.com/moodiac.ai/', 'https://www.facebook.com/moodiacagency'}, 'social hrefs', soc)
                    body = page.inner_text('body')
                    if lang != 'en':
                        leaked = [k for k in en_keys if k in body]
                        check(not leaked, 'untranslated', lang, route, leaked)
                    if route == '':
                        faq_q = {'en': 'Do you only work with local clients?', 'de': 'Arbeitet ihr nur mit Kunden vor Ort?', 'el': 'Συνεργάζεστε μόνο με τοπικούς πελάτες;'}[lang]
                        check(faq_q in body, 'faq', lang)
                        check(page.locator('.studio-history, .moodiac-timeline').count() == 0, 'history off Home', lang)
                    else:
                        timeline = page.locator('.moodiac-timeline').inner_text()
                        check(all(v in timeline for v in ('2005', '2010', 'BMW', 'Völkl', 'Munique')), 'studio history on About', lang)
                    checks += 1
                    if width in (390, 1440) and (lang, theme) in [('en', 'light'), ('en', 'dark'), ('de', 'dark'), ('el', 'light')]:
                        for scope in scopes:
                            name = f'/home/user/trust-shots/{scope.strip(".")}-{lang}-{theme}-{width}.png'
                            Path(name).parent.mkdir(exist_ok=True)
                            page.locator(scope).screenshot(path=name)
                            shots.append(name)
                        if route == '':
                            name = f'/home/user/trust-shots/footer-{lang}-{theme}-{width}.png'
                            page.locator('footer').screenshot(path=name); shots.append(name)
    browser.close()

docs = [doc for doc in (DIST / 'prerender').rglob('index.html') if doc.parent.name != 'creative']
check(len(docs) == 66, 'prerender count', len(docs))
for lang in ['en', 'de', 'el']:
    html = (DIST / 'prerender' / lang / 'index.html').read_text()
    check('noindex' in html, 'noindex', lang)
    lds = [json.loads(m) for m in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', html, re.S)]
    flat = json.dumps(lds)
    check('instagram.com/moodiac.ai' in flat and 'facebook.com/moodiacagency' in flat and 'sameAs' in flat and 'Adonis Fourkiotis' in flat, 'jsonld', lang)
    about = (DIST / 'prerender' / lang / 'about' / 'index.html').read_text()
    check('Alex Tsiolakis' in about and 'timeline-list' in about, 'prerender about', lang)
    check('client-logos' in html, 'prerender logos', lang)

print('checks', checks, 'page errors', len(errors), errors[:5])
print('untranslated keys considered', len(en_keys))
print('FAILS', len(fails))
for f in fails[:40]:
    print(' ', f)
print('shots', len(shots))
raise SystemExit(1 if fails or errors else 0)
