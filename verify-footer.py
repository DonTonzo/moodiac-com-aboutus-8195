from playwright.sync_api import sync_playwright
import json
fails=[];n=0
def check(c,m):
    global n;n+=1
    if not c: fails.append(m)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    for lang in ['en','de','el']:
        for theme in ['light','dark']:
            for w in [320,390,820,1440]:
                pg=b.new_page(viewport={'width':w,'height':900})
                pg.goto(f'http://localhost:4200/{lang}');pg.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)',theme)
                pg.goto(f'http://localhost:4200/{lang}');pg.locator('.footer-sitemap').scroll_into_view_if_needed()
                check(pg.locator('.footer-col').count()==3,f'cols {lang} {w}')
                check(pg.locator('footer a[href$="/ai-toolkit"]').count()==1,f'one toolkit link {lang}')
                links=pg.locator('.footer-col-links a')
                if w>760:
                    check(all(links.nth(i).is_visible() for i in range(links.count())),f'links visible {lang} {w}')
                else:
                    check(not links.first.is_visible(),f'collapsed {lang} {w}')
                    pg.locator('.footer-col h2 button').first.click()
                    check(pg.locator('.footer-col').first.locator('button').get_attribute('aria-expanded')=='true',f'aria {lang} {w}')
                    check(links.first.is_visible(),f'opens {lang} {w}')
                    pg.locator('.footer-col').nth(1).locator('button').click()
                    check(not links.first.is_visible() and pg.locator('.footer-col').nth(1).locator('a').first.is_visible(),f'single open {lang} {w}')
                ov=pg.evaluate('document.documentElement.scrollWidth-innerWidth');check(ov<=0,f'overflow {lang} {theme} {w} {ov}')
                untr=[t for t in pg.locator('.footer-col h2').all_inner_texts() if lang!='en' and t.strip().lower() in ('services','get started')]
                check(not untr,f'untranslated {lang} {untr}')
                if lang=='de' and w in (390,1440): pg.locator('footer').screenshot(path=f'/home/user/trust-shots/footer-sitemap-{theme}-{w}.png')
                if w==1440:
                    pg.locator('.footer-col-links a[href$="/work"]').click();pg.wait_for_url(f'**/{lang}/work')
                pg.close()
    b.close()
print(json.dumps({'checks':n,'fails':fails}))
