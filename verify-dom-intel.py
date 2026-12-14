import re
from pathlib import Path
from playwright.sync_api import sync_playwright

base = 'http://localhost:4200'
labels = {'en': 'Read the quick guide', 'de': 'Zur Kurzanleitung', 'el': 'Δες τον σύντομο οδηγό'}
dist = Path('packages/web/dist')
errors = []
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for theme in ['light', 'dark']:
        page = browser.new_page(reduced_motion='reduce')
        page.add_init_script(f'localStorage.setItem("moodiac-theme", "{theme}")')
        page.route(re.compile(r'^https://'), lambda route: route.abort())
        page.on('pageerror', lambda e: errors.append(str(e)))
        for lang, guide in labels.items():
            route = f'/{lang}/tools/dom-intel'
            for width in (320, 768, 1440):
                page.set_viewport_size({'width': width, 'height': 940})
                assert page.goto(f'{base}/{lang}/ai-toolkit').status == 200
                product = page.locator('.dom-intel-teaser a')
                assert product.get_attribute('href') == route
                product.click()
                page.wait_for_url(base + route)
                assert page.locator('h1').inner_text() == 'DOM Intel.'
                assert page.locator('html').get_attribute('lang') == lang
                assert page.locator('html').get_attribute('data-theme') == theme
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (lang,theme,width)
                assert page.locator('footer a[href$="/tools/dom-intel"]').count() == 1
                page.get_by_role('link', name=guide).click()
                page.wait_for_url(base + route + '#guide')
                page.wait_for_function('window.scrollY > 0')
                assert page.evaluate('document.querySelector("#guide").getBoundingClientRect().top >= document.querySelector("header").getBoundingClientRect().bottom - 2'), (lang,theme,width)
                assert page.locator('#access a').get_attribute('href').startswith('mailto:info@moodiac.com?subject=')
                if lang == 'en' and width == 1440 and theme == 'light':
                    page.evaluate('window.scrollTo(0, 0)')
                    page.screenshot(path='/home/user/dom-intel-preview.png')
            html = (dist / 'prerender' / route.strip('/') / 'index.html').read_text()
            assert guide in html and 'SoftwareApplication' in html and f'https://moodiac.com{route}' in html
            assert f'https://moodiac.com{route}' in (dist / 'sitemap.xml').read_text()
        page.close()
    assert not errors, errors
    browser.close()
print('Passed 18 browser combinations, toolkit/footer discovery, anchor scrolling, mail link, localized prerender and sitemap.')
