import json
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

errors=[]
checks=0
url='https://moodiac.wixsite.com/p2rocks-photo'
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
                page.evaluate('(t)=>localStorage.setItem('+'"moodiac-theme",t)',theme)
                for route in ['', '/work']:
                    page.goto('http://localhost:4200/'+language+route)
                    page.wait_for_function('document.documentElement.lang==="'+language+'"')
                    assert page.locator('.portfolio-card').count()==(8 if route=='/work' else 4)
                    if route=='/work': assert page.locator('.portfolio-1 h3').inner_text()=='Peter-Paul Altmann'
                    card=page.locator('.portfolio-7');card.scroll_into_view_if_needed()
                    card.locator('img').evaluate('(i)=>i.decode()')
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
                    card.click()
                    dialog=page.locator('dialog');dialog.wait_for(state='visible')
                    assert dialog.locator('.project-credit').inner_text()=={
                        'en':'Photography by Peter-Paul Altmann. Everything else by Moodiac.',
                        'de':'Fotografie von Peter-Paul Altmann. Alles andere von Moodiac.',
                        'el':'Φωτογραφίες: Peter-Paul Altmann. Όλα τα υπόλοιπα: Moodiac.'
                    }[language]
                    assert 'wix' not in dialog.inner_text().lower()
                    assert 'wix' not in card.inner_text().lower()
                    link=dialog.locator('a[href="'+url+'"]')
                    assert link.count()==1 and link.get_attribute('target')=='_blank'
                    assert link.inner_text().strip()=={
                        'en':'Visit the photography website',
                        'de':'Fotografie-Website ansehen',
                        'el':'Δες το site φωτογραφίας'
                    }[language]
                    assert dialog.locator('.project-case > p').first.inner_text().startswith({'en':'A bold identity','de':'Eine markante Identität','el':'Μια δυνατή ταυτότητα'}[language])
                    images=dialog.locator('.case-images img');assert images.count()==2
                    for i in range(2):
                        images.nth(i).scroll_into_view_if_needed();images.nth(i).evaluate('(im)=>im.decode()')
                        assert 'wix' not in images.nth(i).get_attribute('alt').lower()
                    assert dialog.evaluate('(d)=>d.scrollWidth<=d.clientWidth')
                    page.keyboard.press('Escape');dialog.wait_for(state='detached')
                    page.wait_for_function('document.activeElement.classList.contains("portfolio-7")')
                    checks+=1
                if width in [390,1440]:
                    page.locator('.portfolio-7').scroll_into_view_if_needed();page.mouse.move(0,0)
                    page.screenshot(path=f'/home/user/p2rocks-gallery-{language}-{theme}-{width}.png')
                    card.click();page.screenshot(path=f'/home/user/p2rocks-case-{language}-{theme}-{width}.png')
                    page.keyboard.press('Escape')
    assert not errors,errors
    browser.close()

for language in ['en','de','el']:
    for route in ['', '/work']:
        html=Path('/home/user/moodiac/packages/web/dist/prerender/'+language+route+'/index.html').read_text()
        soup=BeautifulSoup(html,'html.parser');assert len(soup.select('.portfolio-card'))==(8 if route=='/work' else 4)
        assert soup.select_one('.portfolio-7 img')['src']=='/images/projects/p2rocks-photo-preview.webp'
        assert 'wix' not in soup.select_one('.portfolio-7').get_text().lower()

print(json.dumps({'route_theme_width_case_checks':checks,'prerendered_portfolio_pages':6,'work_cards':8,'home_cards':4,'correct_credit_languages':3,'platform_mentions':0,'page_errors':errors},indent=2))