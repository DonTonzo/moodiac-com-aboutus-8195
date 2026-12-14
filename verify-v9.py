import json, os, re, subprocess, socket
from pathlib import Path
from urllib.parse import unquote
from bs4 import BeautifulSoup
import httpx
from playwright.sync_api import sync_playwright

ROOT=Path('/home/user/moodiac')
spec=json.loads(subprocess.check_output(['bun','-e',"import {services,newOffers} from './packages/web/src/web/lib/services'; import {pagePaths,getSeo} from './packages/web/src/web/lib/seo';console.log(JSON.stringify({services,offers:newOffers,pages:pagePaths.map(path=>({path,...getSeo(path)}))}))"],cwd=ROOT,text=True))
errors=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    page.emulate_media(reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    checks=0
    for language in ['en','de','el']:
        for theme in ['light','dark']:
            for width in [320,390,768,1440]:
                page.set_viewport_size({'width':width,'height':1000})
                page.goto('http://localhost:4200/'+language)
                page.evaluate('(theme)=>localStorage.setItem("moodiac-theme",theme)',theme)
                for item in [x for x in spec['pages'] if x['language']==language]:
                    response=page.goto('http://localhost:4200'+item['path'])
                    assert response.status==200,(item['path'],response.status)
                    page.locator('h1').wait_for()
                    page.wait_for_function('document.documentElement.lang === "'+language+'"')
                    page.evaluate('document.fonts.ready')
                    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(language,theme,width,item['path'],'overflow')
                    assert page.title()==item['title'],(item['path'],page.title(),item['title'])
                    assert page.locator('link[rel="canonical"]').get_attribute('href')==item['url']
                    assert page.locator('link[rel="alternate"][hreflang]').count()==4
                    assert 'noindex' in page.locator('meta[name="robots"]').get_attribute('content')
                    schema=json.loads(page.locator('#moodiac-schema').text_content())
                    assert schema['@context']=='https://schema.org'
                    assert page.locator('main h1').count()==1
                    assert not page.evaluate('Array.from(document.images).some(im=>im.complete&&!im.naturalWidth)')
                    local_links=page.locator('main a[href^="/"]').evaluate_all('(es)=>es.map(e=>e.getAttribute("href"))')
                    assert all(href.startswith('/'+language+'/') or href.startswith('/images/') or href.startswith('/documents/') or href.endswith('.txt') for href in local_links),(item['path'],local_links)
                    if '/services/' in item['path']:
                        service=next(s for s in spec['services'] if item['path'].endswith('/'+s['slug']))
                        assert page.locator('.service-offer').count()==len(service['offers'])
                        for i,offer in enumerate(service['offers']):
                            price=page.locator('.service-offer-price').nth(i).inner_text()
                            assert '€'+f"{offer['price']:,}" in price,(offer['name'],price)
                        assert page.locator('.service-faq details').count()==len(service['faq'])
                    if item['route']=='/websites':
                        assert page.locator('.bundle-card').count()==3
                        for amount in ['€300','€499','€799']:assert amount in page.locator('.bundle-grid').inner_text()
                    page.evaluate('scrollTo({top:700,behavior:"instant"})')
                    box=page.locator('header').bounding_box()
                    assert abs(box['y']-(8 if width<=760 else 12))<2
                    assert page.locator('header').evaluate('(e)=>getComputedStyle(e,"::before").backdropFilter')=='blur(32px) saturate(1.15)'
                    checks+=1
                    if checks % 51 == 0: print(f'Responsive route checks passed: {checks}',flush=True)
    # Preserve corresponding route, query and browser history when switching languages.
    page.set_viewport_size({'width':1440,'height':1000})
    page.goto('http://localhost:4200/en/services/content-production?source=test')
    page.locator('.language-switch:not(.currency-switch) .language-current').hover()
    page.get_by_role('menuitem',name='GR Ελληνικά').click()
    page.wait_for_function('document.documentElement.lang==="el"')
    assert '/el/services/content-production?source=test' in page.url
    assert not page.locator('.language-switch:not(.currency-switch) .language-dropdown').is_visible()
    page.go_back();page.wait_for_function('document.documentElement.lang==="en"')
    page.go_forward();page.wait_for_function('document.documentElement.lang==="el"')
    page.locator('.language-switch:not(.currency-switch) .language-current').focus();page.locator('.language-switch:not(.currency-switch) .language-current').press('ArrowDown')
    page.wait_for_function('document.activeElement.getAttribute("role")==="menuitem"')
    page.keyboard.press('End');page.keyboard.press('Enter')
    page.wait_for_function('document.documentElement.lang==="de"')
    assert not page.locator('.language-switch:not(.currency-switch) .language-dropdown').is_visible()
    page.locator('.language-switch:not(.currency-switch) .language-current').click();page.keyboard.press('Escape')
    assert not page.locator('.language-switch:not(.currency-switch) .language-dropdown').is_visible()
    # Each new named offer is preselected and has its approved reference price.
    offer_checks=0
    for language in ['en','de','el']:
        for offer in spec['offers']:
            page.goto('http://localhost:4200/'+language+'/start?service='+httpx.URL('',params={'service':offer['name']}).query.decode().split('=',1)[1])
            assert page.locator('.service-select button.selected').count()==1
            if offer['name']=='Website revamp':
                assert '€300' in page.locator('.plan-result').inner_text()
            else:
                assert '€'+f"{offer['price']:,}" in page.locator('.offer-estimates').inner_text(),offer
                assert page.locator('#plan-pages').count()==0,'Branding/content must not require a website'
            offer_checks+=1
    # Review-only Greek enquiry: no backend submit or real email.
    page.goto('http://localhost:4200/el/start?service=Outsourced%20photo%2Fvideo%20initiation')
    page.locator('#description').fill('Χρειάζομαι πραγματικές φωτογραφίες για την επιχείρησή μου.')
    page.locator('.project-form form button[type="submit"]').click()
    page.locator('#name').fill('Service Review Test');page.locator('#email').fill('test@example.com')
    page.locator('.project-form form button[type="submit"]').click()
    draft=unquote(page.locator('.draft-review a[href^="mailto:"]').get_attribute('href'))
    assert ('€299' in draft or '299 €' in draft) and '$' not in draft and 'φωτογραφίες' in draft
    assert page.locator('.contact-send button').last.is_disabled()
    page.locator('.email-preview summary').click()
    assert '/ $299' not in page.locator('.email-preview textarea').input_value() and '299' in page.locator('.email-preview textarea').input_value()
    page.goto('http://localhost:4200/en/start?service=Website%20revamp');page.locator('#plan-pages').select_option('6')
    assert 'Pages beyond five' in page.locator('.plan-result').inner_text()
    assert 'Migration' in page.locator('.plan-result').inner_text()
    page.goto('http://localhost:4200/en/start?service=Brand%20bundle')
    page.locator('.service-select button').filter(has_text=re.compile('^Brand kit$')).click()
    assert 'pay twice' in page.locator('.offer-estimates').inner_text()
    # UI controls, portfolio dialogs and currency remain functional.
    page.goto('http://localhost:4200/en/websites');page.locator('.currency-current').click();page.get_by_role('menuitem',name='USD',exact=True).click()
    assert '$880' in page.locator('.bundle-grid').inner_text(), page.locator('.bundle-grid').inner_text()
    page.locator('.billing-toggle button').nth(1).click()
    assert '$1,110' in page.locator('.care-plan').inner_text(), page.locator('.care-plan').inner_text()
    page.locator('.currency-current').click();page.get_by_role('menuitem',name='EUR',exact=True).click()
    assert '€799' in page.locator('.bundle-grid').inner_text()
    page.goto('http://localhost:4200/en/about');page.locator('.portfolio-1').click()
    assert page.locator('dialog').is_visible();page.keyboard.press('Escape');assert not page.locator('dialog').count()
    mobile=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    mobile.goto('http://localhost:4200/en/services');mobile.locator('.language-switch:not(.currency-switch) .language-current').tap()
    mobile.get_by_role('menuitem',name='GR Ελληνικά').tap();mobile.wait_for_function('document.documentElement.lang==="el"')
    mobile.locator('.menu-button').tap();assert mobile.locator('header nav').is_visible()
    mobile.locator('header nav a[href$="/services"]').tap();mobile.locator('header nav').wait_for(state='hidden')
    # Screenshots: hero, scope and directory in both themes, desktop/mobile.
    for theme in ['light','dark']:
        for width in [390,1440]:
            page.set_viewport_size({'width':width,'height':1000})
            page.evaluate('(theme)=>localStorage.setItem("moodiac-theme",theme)',theme)
            for route in ['/el/services','/de/services/brand-identity','/el/services/content-production','/en/services/seo-local-seo']:
                page.goto('http://localhost:4200'+route)
                page.screenshot(path=f'/home/user/moodiac-v9-{route.split("/")[-1]}-{theme}-{width}.png')
                if 'content-production' in route:
                    page.locator('.service-offer').first.scroll_into_view_if_needed()
                    page.screenshot(path=f'/home/user/moodiac-v9-production-scope-{theme}-{width}.png')
    assert not errors,errors
    browser.close()
    print(f'Browser interactions and {offer_checks} offer checks passed',flush=True)

# Check the actual production document server, not only browser-injected metadata.
sock=socket.socket();sock.bind(('127.0.0.1',0));port=sock.getsockname()[1];sock.close()
process=subprocess.Popen(['bun','--env-file=../../.env','src/server.ts'],cwd=ROOT/'packages/web',env={**os.environ,'PORT':str(port)},stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
try:
    line=process.stdout.readline()
    assert 'server ready' in line,line
    with httpx.Client(base_url=f'http://localhost:{port}') as client:
        titles=set()
        for item in spec['pages']:
            response=client.get(item['path']);assert response.status_code==200
            assert response.headers['content-type'].startswith('text/html')
            soup=BeautifulSoup(response.text,'html.parser')
            assert soup.html['lang']==item['language']
            assert soup.select_one('#root h1') is not None
            assert soup.title.text==item['title']
            assert soup.title.text not in titles; titles.add(soup.title.text)
            assert soup.select_one('link[rel="canonical"]')['href']==item['url']
            assert len(soup.select('link[hreflang]'))==4
            assert 'noindex' in response.headers['x-robots-tag']
            assert len(soup.select_one('main').get_text())>500
            graph=json.loads(soup.select_one('#moodiac-schema').text)['@graph']
            if '/services/' in item['path']:
                assert any(s['@type']=='Service' for s in graph)
                assert any(s['@type']=='BreadcrumbList' for s in graph)
            for link in soup.select('main a[href^="/"]'):
                href=link['href'].split('#')[0]
                assert client.get(href).status_code in [200,301],(item['path'],href)
        sitemap=client.get('/sitemap.xml');assert sitemap.status_code==200
        assert len(BeautifulSoup(sitemap.text,'xml').find_all('loc'))==len(spec['pages'])
        assert client.get('/robots.txt').status_code==200
        assert client.get('/missing').status_code==404
        assert client.get('/en/services/missing').status_code==404
        assert client.get('/missing.webp').status_code==404
        assert client.get('/de/services/').status_code==301
        assert client.get('/websites?test=1').headers['location']=='/en/websites?test=1'
        for prefix in ['', '/en', '/de', '/el']:
            old=client.get(prefix+'/creative/?source=legacy')
            assert old.status_code==301 and old.headers['location']==(prefix or '/en')+'/services?source=legacy'
        assert '/creative' not in sitemap.text
        assert client.get('/api/health').status_code==200
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        nojs=browser.new_page(java_script_enabled=False,viewport={'width':390,'height':844})
        nojs.goto(f'http://localhost:{port}/el/services/brand-identity')
        assert nojs.locator('h1').is_visible();assert nojs.locator('.service-offer').count()==3
        assert nojs.locator('.service-offer').first.locator('a').get_attribute('href').startswith('/el/start?service=')
        live=browser.new_page();production_errors=[];live.on('pageerror',lambda e:production_errors.append(str(e)))
        live.goto(f'http://localhost:{port}/de/services/content-production')
        live.locator('.language-switch:not(.currency-switch) .language-current').click();live.get_by_role('menuitem',name='GR Ελληνικά').click()
        live.wait_for_function('document.documentElement.lang==="el"')
        assert not production_errors,production_errors
        browser.close()
finally:
    process.terminate();process.wait(timeout=10)
result={'responsive_route_checks':checks,'offer_preselection_checks':offer_checks,'prerendered_pages_without_js':len(spec['pages']),'seo':'localized metadata, self-canonicals, reciprocal hreflang, JSON-LD, sitemap, redirects and 404s passed','interactions':'language/history, touch menu, offer scopes, overlap guidance, review-only draft, currency/care and portfolio dialog passed','page_errors':errors,'emails_sent':0}
Path('/home/user/moodiac-tools/verification-v9.json').write_text(json.dumps(result,indent=2))
print(json.dumps(result,indent=2))