import json, sys
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

ROOT=Path('/home/user/moodiac')
routes={'':[1,6,3,2],'/creative':[1,3,2,4],'/about':[0,1,6,5],'/work':list(range(8))}
errors=[]
covers=['cause','altmann','siller','tonzobeast','eta','gutekunst','healingjourney','p2rocks-photo']
finish='--finish' in sys.argv
progress=json.loads((ROOT/'verification-work-progress.json').read_text()) if finish else {'checks':0,'dialogs':0}
checks=progress['checks'];dialogs=progress['dialogs']
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    page.route('https://**/*', lambda route: route.abort())
    page.emulate_media(reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    if not finish:
        for lang in ['en','de','el']:
            for theme in ['light','dark']:
                for width in [320,390,768,1440]:
                    page.set_viewport_size({'width':width,'height':1000})
                    page.goto('http://localhost:4200/'+lang)
                    page.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)',theme)
                    for route,indices in routes.items():
                        page.goto('http://localhost:4200/'+lang+route)
                        page.locator('h1').wait_for()
                        assert page.locator('.portfolio-card').count()==len(indices),(lang,route,width)
                        assert page.locator('.portfolio-card').evaluate_all(r'(es)=>es.map(e=>Number(e.className.match(/portfolio-(\d+)/)[1]))')==indices
                        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(lang,route,width)
                        assert page.locator('header a[href="/'+lang+'/work"]').count()==1
                        if route != '/work':
                            boxes=page.locator('.portfolio-image').evaluate_all('(es)=>es.map(e=>({x:e.getBoundingClientRect().x,y:e.getBoundingClientRect().y,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))')
                            assert max(b['w'] for b in boxes)-min(b['w'] for b in boxes)<1
                            assert all(abs(b['w']/b['h']-1.5)<0.01 for b in boxes)
                            assert abs(boxes[0]['y']-boxes[1]['y'])<1
                            if width==1440:assert max(b['y'] for b in boxes)-min(b['y'] for b in boxes)<1
                            else:assert abs(boxes[2]['y']-boxes[3]['y'])<1 and boxes[2]['y']>boxes[0]['y']
                            assert page.locator('main a[href="/'+lang+'/work"]').count()>=1
                        else:
                            assert page.locator('header nav a.active').get_attribute('href')=='/'+lang+'/work'
                            assert page.locator('.work-hero > p').inner_text().startswith({'en':'Identity','de':'Identität','el':'Ταυτότητες'}[lang])
                        for i in indices:
                            card=page.locator('.portfolio-'+str(i))
                            card.scroll_into_view_if_needed()
                            card.locator('img').evaluate('(i)=>i.decode()')
                            info=card.locator('img').evaluate('(i)=>({src:i.currentSrc,w:i.naturalWidth,h:i.naturalHeight})')
                            assert info['src'].endswith('/images/projects/'+covers[i]+'-cover-approved.webp') and info['w']==1536 and info['h']==1024,(lang,route,i,info)
                            assert 'wix' not in card.inner_text().lower()
                            if route != '/work' and i != indices[0]: continue
                            card.click();dialog=page.locator('dialog');dialog.wait_for(state='visible')
                            assert dialog.evaluate('(d)=>d.scrollWidth<=d.clientWidth'),(lang,width,route,i)
                            assert 'wix' not in dialog.inner_text().lower()
                            for img in dialog.locator('img').all():
                                if img.is_visible():
                                    img.scroll_into_view_if_needed()
                                    img.evaluate('(i)=>i.decode()')
                            for link in dialog.locator('a[target="_blank"]').all():
                                assert 'noopener' in (link.get_attribute('rel') or '')
                            page.keyboard.press('Escape');dialog.wait_for(state='detached')
                            page.wait_for_function('(i)=>document.activeElement.classList.contains("portfolio-"+i)',arg=i)
                            dialogs+=1
                            print(f'Dialog {dialogs}: {lang} {theme} {width} {route} {i}',flush=True)
                        checks+=1
                        (ROOT/'verification-work-progress.json').write_text(json.dumps({'checks':checks,'dialogs':dialogs}))
                        print(f"Portfolio check {checks}: {lang} {theme} {width} {route or 'home'}",flush=True)
                    if width in [390,1440]:
                        page.goto('http://localhost:4200/'+lang+'/work')
                        page.locator('.work-gallery').scroll_into_view_if_needed()
                        page.mouse.move(0,0)
                        page.screenshot(path=f'/home/user/moodiac-work-{lang}-{theme}-{width}.png',full_page=True)
                        page.goto('http://localhost:4200/'+lang)
                        page.locator('.portfolio-grid').scroll_into_view_if_needed()
                        page.screenshot(path=f'/home/user/moodiac-home-selection-{lang}-{theme}-{width}.png')
    for lang in ['en','de','el']:
        for width in [1024,1100,1200,1440]:
            page.set_viewport_size({'width':width,'height':1000});page.goto('http://localhost:4200/'+lang+'/work')
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(lang,width,'page overflow')
            if page.locator('header nav').is_visible():
                boxes=[page.locator(sel).bounding_box() for sel in ['header .logo','header nav','header .header-right']]
                assert boxes[0]['x']+boxes[0]['width']<=boxes[1]['x']+1 and boxes[1]['x']+boxes[1]['width']<=boxes[2]['x']+1,(lang,width,boxes)
    page.set_viewport_size({'width':1440,'height':1000});page.goto('http://localhost:4200/en/work')
    page.locator('.language-current').hover();page.get_by_role('menuitem',name='GR Ελληνικά').click()
    page.wait_for_url('**/el/work');assert page.locator('.portfolio-card').count()==8
    mobile=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    mobile.goto('http://localhost:4200/de');mobile.locator('.menu-button').tap()
    mobile.locator('header nav a[href="/de/work"]').tap();mobile.wait_for_url('**/de/work')
    assert not mobile.locator('header nav').is_visible()
    assert not errors,errors
    browser.close()
for lang in ['en','de','el']:
    for route,indices in routes.items():
        soup=BeautifulSoup((ROOT/'packages/web/dist/prerender'/lang/route.lstrip('/')/'index.html').read_text(),'html.parser')
        assert len(soup.select('.portfolio-card'))==len(indices)
        assert all(soup.select_one('.portfolio-'+str(i)+' img')['src']=='/images/projects/'+covers[i]+'-cover-approved.webp' for i in indices)
        assert [int(c['class'][1].split('-')[1]) for c in soup.select('.portfolio-card')]==indices
        assert 'noindex' in soup.select_one('meta[name="robots"]')['content']
result={'responsive_portfolio_checks':checks,'project_dialog_checks':dialogs,'static_portfolio_pages':12,'selected_home_projects':4,'work_projects':8,'navigation':'localized desktop/mobile and Work language preservation passed','page_errors':errors,'emails_sent':0,'bookings_submitted':0}
(ROOT/'verification-work.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))