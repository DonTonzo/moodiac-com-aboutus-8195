from playwright.sync_api import sync_playwright
from pathlib import Path
import json, uuid

catalog=json.loads(Path('/home/user/moodiac-tools/translated.json').read_text())
norm=lambda s:' '.join(s.split())
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto('http://localhost:4200/',wait_until='networkidle')
    assert page.locator('html').get_attribute('lang')=='en'
    checks=0
    for lang,button in [('en','English'),('de','Deutsch'),('el','Ελληνικά')]:
        page.get_by_role('button',name=button,exact=True).click()
        for theme in ['light','dark']:
            page.evaluate('(t)=>localStorage.setItem("moodiac-theme",t)',theme)
            for width in [1440,768,390,320]:
                page.set_viewport_size({'width':width,'height':1000})
                for route in ['/','/websites','/creative','/about','/start']:
                    page.goto('http://localhost:4200'+route,wait_until='networkidle')
                    assert page.locator('html').get_attribute('lang')==lang
                    assert page.locator('html').get_attribute('data-theme')==theme
                    assert not page.evaluate('document.documentElement.scrollWidth>innerWidth'),(lang,theme,width,route)
                    assert not page.locator('img').evaluate_all('(els)=>els.filter(e=>e.complete&&!e.naturalWidth).map(e=>e.src)')
                    assert page.locator('.language-switch button[aria-pressed="true"]').inner_text()=={'en':'EN','de':'DE','el':'GR'}[lang]
                    if lang!='en':
                        texts=page.locator('main').evaluate('''e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let a=[],n;while(n=w.nextNode()){let t=n.textContent.replace(/\\s+/g,' ').trim();if(t)a.push(t)}return a}''')
                        misses=[s for s in texts if s in catalog and catalog[s][lang]!=s and s not in ['I']]
                        assert not misses,(lang,route,misses)
                    checks+=1
                if width in [1440,390] and lang in ['de','el']:
                    page.locator('.header').screenshot(path=f'/home/user/moodiac-header-{lang}-{theme}-{width}.png')
                    page.locator('.plan-calculator').screenshot(path=f'/home/user/moodiac-calculator-{lang}-{theme}-{width}.png')
                    page.locator('.footer-contact').screenshot(path=f'/home/user/moodiac-footer-{lang}-{theme}-{width}.png')
    page.set_viewport_size({'width':1440,'height':1000})
    page.get_by_role('button',name='English',exact=True).click()
    page.goto('http://localhost:4200/start',wait_until='networkidle')
    selection=page.locator('.service-select')
    selection.get_by_role('button',name='Print design',exact=True).click()
    selection.get_by_role('button',name='Brand identity',exact=True).click()
    assert selection.locator('[aria-pressed="true"]').count()==3
    assert 'Full Brand Launch' in page.locator('.plan-result').inner_text()
    page.locator('#plan-pages').select_option('1')
    assert 'Brand Kickstart' in page.locator('.plan-result').inner_text()
    page.get_by_role('checkbox',name='I need business card design',exact=True).check()
    assert 'Full Brand Launch' in page.locator('.plan-result').inner_text()
    page.get_by_role('checkbox',name='I need an online shop',exact=True).check()
    assert 'E-commerce / shop' in page.locator('.plan-result').inner_text()
    selection.get_by_role('button',name='Monthly care',exact=True).click()
    selection.get_by_role('button',name='Annual care',exact=True).click()
    assert selection.get_by_role('button',name='Monthly care',exact=True).get_attribute('aria-pressed')=='false'
    assert 'USD on request' in page.locator('.plan-result').inner_text()
    page.locator('#description').fill('TEST — Moodiac automated form verification. This is not a customer project; safely ignore this enquiry.')
    page.get_by_role('button',name='Deutsch',exact=True).click()
    assert selection.locator('[aria-pressed="true"]').count()==4
    assert page.locator('#description').input_value().startswith('TEST')
    assert page.locator('#materials').input_value()=='A few ideas, but I need guidance'
    assert page.locator('#budget').input_value()=='Website · €300 / $300'
    page.get_by_role('button',name='English',exact=True).click()
    page.get_by_role('button',name='Next: your details').click()
    page.locator('#name').fill('Moodiac TEST main')
    page.locator('#email').fill('not-an-email')
    page.get_by_role('button',name='Review my brief').click()
    assert page.locator('#email').is_visible()
    email=f'moodiac-test-{uuid.uuid4().hex[:10]}@example.com'
    page.locator('#email').fill(email)
    page.get_by_role('button',name='Review my brief').click()
    send=page.locator('.draft-review').get_by_role('button',name='Send enquiry',exact=True)
    assert send.is_disabled()
    page.locator('.draft-review .consent-label input').check()
    page.wait_for_function('()=>!document.querySelector(".draft-review .contact-send .button")?.disabled')
    requests=[]
    page.on('request',lambda r:requests.append(r) if '/leads/submit' in r.url else None)
    send.click()
    page.locator('.draft-review .contact-status').wait_for(timeout=30000)
    main_id=page.locator('.draft-review .contact-status code').inner_text()
    footer=page.locator('.footer-contact')
    footer.locator('#footer-name').fill('Moodiac TEST footer')
    footer.locator('#footer-email').fill(email)
    footer.locator('#footer-message').fill('TEST — Footer contact form verification only, not a customer enquiry. Safe to ignore.')
    footer.get_by_role('button',name='Continue to send').click()
    footer.locator('.consent-label input').check()
    footer.get_by_role('button',name='Send enquiry',exact=True).click()
    footer.locator('.contact-status').wait_for(timeout=30000)
    footer_id=footer.locator('.contact-status code').inner_text()
    # Replay via typed client: idempotency must return the same receipt, not create a second lead.
    captured=requests[0].post_data_json
    payload=captured.get('json',captured)
    replay=page.evaluate('''async input=>{const {client}=await import('/src/web/lib/api.ts');return await client.leads.submit(input)}''',payload)
    assert replay['id']==main_id
    for change in [{'consent':False},{'email':'invalid'},{'website':'spam'},{'token':'invalid'}]:
        invalid={**payload,**change,'requestId':str(uuid.uuid4())}
        result=page.evaluate('''async input=>{const {client}=await import('/src/web/lib/api.ts');try{await client.leads.submit(input);return 'accepted'}catch(e){return e.code}}''',invalid)
        assert result=='BAD_REQUEST',result
    forbidden=page.request.post(requests[0].url,data=captured,headers={'Origin':'https://untrusted.example'})
    assert forbidden.status==403
    page.screenshot(path='/home/user/moodiac-contact-saved.png',full_page=True)
    meta=page.locator('meta[property="og:image"]').get_attribute('content')
    assert meta and meta.startswith('https://')
    image=page.request.get(meta)
    assert image.ok and image.body()==Path('/home/user/moodiac/packages/web/public/og-image.png').read_bytes()
    assert page.locator('meta[name="twitter:card"]').get_attribute('content')=='summary_large_image'
    assert not errors,errors
    Path('/home/user/moodiac-tools/test-receipts.json').write_text(json.dumps({'main':main_id,'footer':footer_id,'email':email}))
    print(json.dumps({'responsive_language_theme_route_checks':checks,'main_reference':main_id,'footer_reference':footer_id,'notification_state':replay['notification'],'multiselect_calculator_validation_idempotency_origin_og':'passed','page_errors':errors},indent=2))
    browser.close()