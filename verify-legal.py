import json, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path('/home/user/moodiac')
paths = json.loads(subprocess.check_output(['bun', '-e', "import {pagePaths} from './packages/web/src/web/lib/seo';console.log(JSON.stringify(pagePaths))"], cwd=ROOT, text=True))
PHONE = '690 604 6331'
fails, checks, errors = [], 0, []
def check(ok, label):
    global checks; checks += 1
    if not ok: fails.append(label)

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = b.new_page(viewport={'width': 1440, 'height': 1000})
    page.on('pageerror', lambda e: errors.append(str(e)))
    # Phone only on imprint, on every rendered page
    for path in paths:
        page.goto('http://localhost:4200' + path); page.locator('h1').wait_for()
        text = page.locator('body').inner_text()
        check((PHONE in text) == path.endswith('/imprint'), f'phone placement {path}')
        check('Before we go live' not in text and 'Bevor wir live gehen' not in text, f'old dialog text {path}')
    # Static prerender docs too
    for doc in (ROOT / 'packages/web/dist/prerender').rglob('index.html'):
        html = doc.read_text()
        check((PHONE in html) == ('/imprint/' in str(doc)), f'prerender phone {doc}')
    for lang in ['en', 'de', 'el']:
        for theme in ['light', 'dark']:
            for w in [320, 390, 1440]:
                page.set_viewport_size({'width': w, 'height': 900})
                page.goto(f'http://localhost:4200/{lang}')
                page.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)', theme)
                for slug in ['imprint', 'privacy', 'terms']:
                    page.goto(f'http://localhost:4200/{lang}/{slug}'); page.locator('.legal-body').wait_for()
                    check(page.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'overflow {lang} {theme} {w} {slug}')
                    check(page.locator('.legal-section').count() >= 8, f'sections {lang} {slug}')
                    check(page.locator('.legal-nav a.active').count() == 1, f'active nav {lang} {slug}')
                    if w == 390 and slug == 'imprint':
                        page.screenshot(path=f'/home/user/trust-shots/legal-{lang}-{theme}-390.png', full_page=True)
        # footer links navigate
        page.set_viewport_size({'width': 1440, 'height': 900})
        page.goto(f'http://localhost:4200/{lang}')
        for slug in ['imprint', 'privacy', 'terms']:
            page.locator(f'.footer-legal a[href$="/{slug}"]').click()
            page.wait_for_url(f'**/{lang}/{slug}')
            check(page.locator('.legal-body').count() == 1, f'footer link {lang} {slug}')
            page.goto(f'http://localhost:4200/{lang}')
        page.goto(f'http://localhost:4200/{lang}/start')
        check(page.locator('a[href$="/privacy"]').count() >= 1, f'privacy link in form {lang}')
    page.goto('http://localhost:4200/de/imprint'); page.locator('.legal-body').wait_for()
    page.screenshot(path='/home/user/trust-shots/legal-de-1440.png', full_page=True)
    b.close()
print(json.dumps({'checks': checks, 'fails': fails[:20], 'fail_count': len(fails), 'page_errors': errors[:5]}, ensure_ascii=False))
raise SystemExit(1 if fails or errors else 0)
