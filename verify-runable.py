import json, cv2, numpy as np
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = 'https://runable.com/?refer_code=HV6BPB'
DIST = Path('/home/user/moodiac/packages/web/dist')
errors, checks, shots = [], 0, []
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1440, 'height': 1000})
    page.route('https://**/*', lambda route: route.abort())
    page.emulate_media(reduced_motion='reduce')
    page.on('pageerror', lambda e: errors.append(str(e)))
    for lang in ['en', 'de', 'el']:
        for theme in ['light', 'dark']:
            for width in [320, 390, 768, 1440]:
                page.set_viewport_size({'width': width, 'height': 1000})
                page.goto(f'http://localhost:4200/{lang}')
                page.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)', theme)
                assert page.locator('.runable-teaser, main [data-referral^=runable]').count() == 0
                for route, scope in [('/ai-toolkit', '.runable-page')]:
                    page.goto(f'http://localhost:4200/{lang}{route}')
                    page.locator(scope).first.wait_for()
                    page.locator(scope).first.scroll_into_view_if_needed()
                    page.wait_for_timeout(150)
                    links = page.locator(f'{scope} a[data-referral]').evaluate_all('(es)=>es.map(e=>({h:e.getAttribute("href"),r:e.rel,t:e.target}))')
                    assert any(l['h'] == URL for l in links) and all(l['h'] in (URL, 'https://kling.ai/h5-app/invitation?code=7BSTA7ZQQPVV') and 'sponsored' in l['r'] and 'noopener' in l['r'] and l['t'] == '_blank' for l in links), (lang, route, links)
                    qr = page.locator(f'{scope} .runable-qr img').first
                    qr.scroll_into_view_if_needed()
                    page.wait_for_function('(e)=>e.complete&&e.naturalWidth>0', arg=qr.element_handle())
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'), ('overflow', lang, route, width)
                    clipped = page.locator(f'{scope} h1, {scope} h2, {scope} h3, {scope} p, {scope} b, {scope} strong, {scope} .button').evaluate_all('(es)=>es.filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflow!=="visible").length')
                    assert clipped == 0, ('clipped', lang, route, width)
                    assert page.locator(f'{scope} .runable-disclosure').count() >= 1
                    assert page.locator(f'footer a[href="/{lang}/ai-toolkit"]').count() == 1
                    if theme == 'light' and width in (390, 1440):
                        data = page.locator(f'{scope} .runable-qr img').first.screenshot()
                        img = cv2.imdecode(np.frombuffer(data, np.uint8), cv2.IMREAD_COLOR)
                        img = cv2.copyMakeBorder(cv2.resize(img, None, fx=3, fy=3, interpolation=cv2.INTER_NEAREST), 40, 40, 40, 40, cv2.BORDER_CONSTANT, value=(255, 255, 255))
                        decoded = cv2.QRCodeDetector().detectAndDecode(img)[0]
                        assert decoded == URL, ('qr', lang, route, width, decoded)
                    checks += 1
                    if (lang, theme, width) in [('en', 'light', 1440), ('de', 'dark', 390), ('el', 'light', 390), ('en', 'dark', 1440)]:
                        name = f'/home/user/runable-{route.strip("/") or "home"}-{lang}-{theme}-{width}.png'
                        if route:
                            page.screenshot(path=name, full_page=True)
                        else:
                            page.locator(scope).screenshot(path=name)
                        shots.append(name)
            # FAQ interaction
            page.goto(f'http://localhost:4200/{lang}/ai-toolkit')
            btn = page.locator('.runable-faq .faq-item button').first
            btn.click(); assert btn.get_attribute('aria-expanded') == 'true'
            assert page.locator('#runable-faq-0').is_visible()
            btn.click(); assert btn.get_attribute('aria-expanded') == 'false'
    browser.close()

for lang in ['en', 'de', 'el']:
    html = (DIST / 'prerender' / lang / 'ai-toolkit' / 'index.html').read_text()
    assert URL.replace('&', '&amp;') in html and 'runable-referral-qr.svg' in html and 'noindex' in html
    assert 'sponsored' in html
    home = (DIST / 'prerender' / lang / 'index.html').read_text()
    assert 'runable-teaser' not in home and URL not in home
sitemap = (DIST / 'sitemap.xml').read_text()
assert sitemap.count('/ai-toolkit</loc>') == 3
assert not errors, errors
print(json.dumps({'checks': checks, 'page_errors': len(errors), 'prerender': 'ok', 'sitemap': 'ok', 'screenshots': shots}, indent=1))
