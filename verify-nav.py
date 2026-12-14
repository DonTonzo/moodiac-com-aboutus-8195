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
            for w in [320,390,820,1024,1440]:
                pg=b.new_page(viewport={'width':w,'height':800})
                pg.add_init_script(f"localStorage.setItem('moodiac-theme','{theme}')")
                pg.goto(f'http://localhost:4200/{lang}/work');pg.wait_for_timeout(300)
                ov=pg.evaluate('document.documentElement.scrollWidth-window.innerWidth');check(ov<=0,f'overflow {lang} {theme} {w} {ov}')
                if w>760:
                    pg.hover('.nav-trigger');pg.wait_for_timeout(150)
                    check(pg.locator('#nav-services').is_visible(),f'dropdown hover {lang} {w}')
                    box=pg.locator('#nav-services').bounding_box();check(box and box['x']+box['width']<=w,f'dropdown clipped {lang} {w}')
                    check(pg.locator('header nav a.active').get_attribute('href')==f'/{lang}/work',f'active {lang} {w}')
                    if lang=='de' and theme=='light' and w==1440: pg.screenshot(path='/home/user/trust-shots/nav-desktop.png')
                    pg.locator('#nav-services a[href$="/services"]').click();pg.wait_for_url(f'**/{lang}/services')
                    check(pg.locator('.nav-trigger.active').count()==1,f'services active {lang} {w}')
                else:
                    pg.locator('.menu-button').tap() if False else pg.locator('.menu-button').click()
                    check(pg.locator('header nav').is_visible(),f'menu open {lang} {w}')
                    check(pg.locator('.nav-cta').is_visible(),f'cta {lang} {w}')
                    nb=pg.locator('header nav').bounding_box();check(nb['y']+nb['height']<=800,f'menu taller than viewport {lang} {w} {nb}')
                    ov=pg.evaluate('document.documentElement.scrollWidth-window.innerWidth');check(ov<=0,f'overflow open {lang} {theme} {w}')
                    if w==390 and theme in('light','dark') and lang=='de': pg.screenshot(path=f'/home/user/trust-shots/nav-mobile-{theme}.png')
                    pg.locator('header nav a[href$="/websites"]').click();pg.wait_for_url(f'**/{lang}/websites')
                    check(not pg.locator('header nav').is_visible(),f'menu closes {lang} {w}')
                pg.close()
    b.close()
print(json.dumps({'checks':n,'fails':fails}))
