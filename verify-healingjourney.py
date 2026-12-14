import json
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

errors=[]
checks=0
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    page.emulate_media(reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    for language in ['en','de','el']:
        for theme in ['light','dark']:
            for width in [320,390,768,1440]:
                page.set_viewport_size({'width':width,'height':1000})
                page.goto('http://localhost:4200/'+language)
                page.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)',theme)
                for route in ['', '/about','/work']:
                    page.goto('http://localhost:4200/'+language+route)
                    page.wait_for_function('document.documentElement.lang==="'+language+'"')
                    assert page.locator('.portfolio-card').count()==(8 if route=='/work' else 4)
                    card=page.locator('.portfolio-6')
                    card.scroll_into_view_if_needed()
                    card.locator('img').evaluate('(i)=>i.decode()')
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
                    card.click()
                    dialog=page.locator('dialog');dialog.wait_for(state='visible')
                    assert dialog.get_by_role('link',name='Visit tonzobeast.com',exact=True).count()==0
                    link=dialog.locator('a[href="https://www.healingjourney.gr/"]')
                    assert link.count()==1 and link.get_attribute('target')=='_blank'
                    assert dialog.locator('.project-case > p').inner_text().startswith({'en':'Visual identity','de':'Visuelle Identität','el':'Οπτική ταυτότητα'}[language])
                    assert not dialog.locator('.healingjourney-details').get_attribute('open')
                    dialog.locator('.healingjourney-details summary').click()
                    images=dialog.locator('.case-images img')
                    assert images.count()==3
                    for i in range(3):
                        images.nth(i).scroll_into_view_if_needed()
                        images.nth(i).evaluate('(im)=>im.decode()')
                    assert dialog.evaluate('(d)=>d.scrollWidth<=d.clientWidth')
                    page.keyboard.press('Escape');dialog.wait_for(state='detached')
                    page.wait_for_function('document.activeElement.classList.contains("portfolio-6")')
                    checks+=1
                if width in [390,1440]:
                    page.locator('.portfolio-6').scroll_into_view_if_needed()
                    page.screenshot(path=f'/home/user/healingjourney-gallery-{language}-{theme}-{width}.png')
                    card.click();page.screenshot(path=f'/home/user/healingjourney-case-{language}-{theme}-{width}.png')
                    page.keyboard.press('Escape')
    assert not errors,errors
    browser.close()

for language in ['en','de','el']:
    for route in ['', '/about','/work']:
        html=Path('/home/user/moodiac/packages/web/dist/prerender/'+language+route+'/index.html').read_text()
        soup=BeautifulSoup(html,'html.parser')
        assert len(soup.select('.portfolio-card'))==(8 if route=='/work' else 4)
        assert soup.select_one('.portfolio-6 img')['src']=='/images/projects/healingjourney-preview.webp'

print(json.dumps({'route_theme_width_case_checks':checks,'prerendered_portfolio_pages':9,'work_cards':8,'selected_cards':4,'page_errors':errors,'bookings_submitted':0},indent=2))