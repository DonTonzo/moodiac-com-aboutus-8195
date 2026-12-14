from playwright.sync_api import sync_playwright
from urllib.parse import unquote
import json

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width':390,'height':844})
    page.emulate_media(reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto('http://localhost:4200/')
    page.evaluate('localStorage.setItem("moodiac-language","el")')
    headings={}
    for route in ['/', '/about', '/creative', '/websites', '/start']:
        page.goto('http://localhost:4200'+route)
        headings[route]=page.locator('h1').inner_text()
        page.screenshot(path='/home/user/moodiac-v8-greek-'+(route.strip('/') or 'home')+'.png')
    page.goto('http://localhost:4200/websites')
    page.get_by_role('button',name='USD',exact=True).click()
    assert '$799' in page.locator('.bundle-grid').inner_text()
    page.locator('.billing-toggle button').nth(1).click()
    assert '$1,000' not in page.locator('.care-plan').inner_text()
    page.get_by_role('button',name='EUR',exact=True).click()
    assert '€1,000' in page.locator('.care-plan').inner_text()
    page.locator('.faq-item summary').first.click() if page.locator('.faq-item summary').count() else None
    page.goto('http://localhost:4200/start?service=Full%20Brand%20Launch')
    assert 'μπάτζετ' in page.locator('label[for="budget"]').inner_text().lower()
    page.locator('#plan-pages').select_option('6')
    assert page.locator('.plan-result ul').is_visible()
    page.locator('#plan-pages').select_option('5')
    assert 'Full Brand Launch' in page.locator('.plan-result').inner_text()
    page.locator('#description').fill('Ένα νέο site για το εργαστήριό μου.')
    page.locator('.guided-brief summary').click()
    for id,value in [('goals','Ένα καθαρό ξεκίνημα'),('audience','Νέοι πελάτες'),('pivot','Χειροποίητη δημιουργία'),('content','Κείμενα και φωτογραφίες έτοιμα')]:
        page.locator('#'+id).fill(value)
    page.locator('.project-form form button[type="submit"]').click()
    page.locator('#name').fill('Greek Copy Test')
    page.locator('#email').fill('test@example.com')
    page.locator('#company').fill('Δοκιμαστικό εργαστήριο')
    page.locator('.project-form form button[type="submit"]').click()
    draft=unquote(page.locator('.draft-review a[href^="mailto:"]').get_attribute('href'))
    assert 'Μπάτζετ:' in draft and 'Χειροποίητη δημιουργία' in draft and 'Full Brand Launch' in draft
    page.locator('.email-preview summary').click()
    assert 'Δοκιμαστικό εργαστήριο' in page.locator('.email-preview textarea').input_value()
    # Emulate the native accessibility preference; no email is submitted.
    cdp=page.context.new_cdp_session(page)
    cdp.send('Emulation.setEmulatedMedia',{'features':[{'name':'prefers-reduced-transparency','value':'reduce'}]})
    assert page.evaluate('matchMedia("(prefers-reduced-transparency:reduce)").matches')
    glass=page.locator('header').evaluate('(el)=>{const p=getComputedStyle(el,"::before");return {blur:p.backdropFilter,mask:p.maskImage,color:p.backgroundColor}}')
    assert glass['blur']==glass['mask']=='none',glass
    assert not errors,errors
    print(json.dumps({'greek_headings':headings,'interactions':'currency, annual care, calculator, Greek draft and reduced-transparency fallback passed; no email sent','errors':errors},ensure_ascii=False,indent=2))
    browser.close()