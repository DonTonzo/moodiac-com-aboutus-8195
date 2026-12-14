from playwright.sync_api import sync_playwright
import json
from urllib.parse import unquote
from pathlib import Path

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto('http://localhost:4200/',wait_until='networkidle')
    assert page.locator('.portfolio-card').count()==6
    previews=['cause','altmann','siller','tonzobeast','eta','gutekunst']
    for index,slug in enumerate(previews):
        image=page.locator('.portfolio-card img').nth(index)
        assert image.get_attribute('src')==f'/images/projects/{slug}-preview.webp'
        image.scroll_into_view_if_needed()
        image.evaluate('(e)=>e.decode()')
        assert image.evaluate('(e)=>e.naturalWidth>=1200 && e.naturalWidth/e.naturalHeight===1.5')
    submit=page.get_by_role('button',name='Show my next steps')
    assert submit.is_disabled()
    for id in ['audience','message','identity','action']:
        page.locator(f'#brand-check-{id}').select_option('mixed' if id=='message' else 'clear')
    submit.click()
    assert page.locator('.brand-check-results li').count()==1
    assert 'plain-language offer' in page.locator('.brand-check-results').inner_text()
    assert page.get_by_role('link',name='Discuss it in a free brand audit').get_attribute('href')=='/start?service=Free%20brand%20audit'
    page.get_by_role('button',name='Start again').click()
    assert submit.is_disabled() and page.locator('.brand-check-results').count()==0
    for id in ['audience','message','identity','action']:
        page.locator(f'#brand-check-{id}').select_option('clear')
    submit.click()
    assert 'not a verified assessment' in page.locator('.brand-check-results').inner_text()
    page.locator('.brand-reflection').screenshot(path='/home/user/moodiac-reflection-desktop.png')
    page.get_by_role('button',name='Start again').click()
    assert page.locator('.bundle-card').count()==2
    assert page.locator('html').get_attribute('data-theme')=='light'
    page.screenshot(path='/home/user/moodiac-v4-light.png',full_page=True)
    page.get_by_role('button',name='Switch to dark mode').click()
    assert page.evaluate('localStorage.getItem("moodiac-theme")')=='dark'
    page.reload(wait_until='networkidle')
    assert page.locator('html').get_attribute('data-theme')=='dark'
    assert page.evaluate('getComputedStyle(document.documentElement).colorScheme')=='dark'
    page.screenshot(path='/home/user/moodiac-v4-dark.png',full_page=True)
    results=[]
    for theme in ['dark','light']:
        page.evaluate('(t)=>{localStorage.setItem("moodiac-theme",t)}',theme)
        for width in [1440,1024,820,768,390,320]:
            page.set_viewport_size({'width':width,'height':900})
            for route in ['/','/websites','/creative','/about','/start']:
                page.goto('http://localhost:4200'+route,wait_until='networkidle')
                page.locator('h1').wait_for()
                assert page.locator('html').get_attribute('data-theme')==theme
                overflow=page.evaluate('document.documentElement.scrollWidth > innerWidth')
                assert not overflow,(theme,width,route,page.evaluate('document.documentElement.scrollWidth'))
                broken=page.locator('img').evaluate_all('(els)=>els.filter(e=>e.complete&&!e.naturalWidth).map(e=>e.src)')
                assert not broken,broken
                results.append([theme,width,route,'pass'])
            if width==390:
                page.goto('http://localhost:4200/',wait_until='networkidle')
                page.screenshot(path=f'/home/user/moodiac-v4-{theme}-mobile.png',full_page=True)
                page.get_by_role('button',name='Open menu').click()
                page.locator('.nav').get_by_role('link',name='Websites',exact=True).click()
                assert page.url.endswith('/websites')
                assert page.get_by_role('button',name='Open menu').get_attribute('aria-expanded')=='false'
    page.set_viewport_size({'width':1440,'height':1000})
    page.goto('http://localhost:4200/',wait_until='networkidle')
    for name in ['Cause I Am Worth It','Peter-Paul Altmann','Siller','Tonzobeast','ETA Motors','Gemüse Gutekunst']:
        trigger=page.get_by_role('button',name=f'Explore {name} project')
        trigger.click()
        assert page.get_by_role('dialog',name=name).is_visible()
        if name=='Peter-Paul Altmann':
            assert page.get_by_role('link',name='Visit peterpaulaltmann.com').get_attribute('href')=='https://www.peterpaulaltmann.com/'
            assert page.get_by_role('link',name='Read Altmann brand book').get_attribute('target')=='_blank'
            with page.expect_download() as altmann_download:
                page.get_by_role('link',name='Download Altmann brand book (PDF)').click()
            assert altmann_download.value.suggested_filename=='Peter-Paul-Altmann-Brand-Book.pdf'
            assert Path(altmann_download.value.path()).read_bytes()==Path('/home/user/altmann-brand-book.report/Peter-Paul-Altmann-Brand-Book.pdf').read_bytes()
            response=page.request.get('http://localhost:4200/documents/peter-paul-altmann-brand-book.pdf')
            assert response.ok and 'application/pdf' in response.headers['content-type']
            page.locator('.inline-brand-guide summary').click()
            assert page.locator('.altmann-palette code').count()==5
            assert 'not a new brand font' in page.locator('.inline-brand-guide').inner_text()
            page.locator('.case-archive summary').click()
            for image in page.locator('.case-archive img').all():
                image.scroll_into_view_if_needed()
                image.evaluate('(e)=>e.decode()')
            assert page.locator('.case-archive img').count()==4
            assert not page.get_by_role('dialog').evaluate('(e)=>e.scrollWidth>e.clientWidth')
        if name=='Tonzobeast':
            assert page.get_by_role('link',name='Visit tonzobeast.com').get_attribute('href')=='https://www.tonzobeast.com/'
            board=page.locator('.case-brand-showcase img').first
            board.scroll_into_view_if_needed()
            page.wait_for_function('()=>document.querySelector(".case-brand-showcase img")?.naturalWidth===1536')
            assert page.get_by_role('link',name='View Tonzobeast board full size').get_attribute('target')=='_blank'
            assert 'not as a record of the original commissioned deliverables' in page.locator('.case-brand-showcase').first.inner_text()
            assert page.get_by_role('link',name='Read the brand book').get_attribute('href')=='/documents/tonzobeast-brand-book.pdf'
            with page.expect_download() as book_download:
                page.get_by_role('link',name='Download brand book (PDF)').click()
            assert book_download.value.suggested_filename=='Tonzobeast-Brand-Book.pdf'
        if name=='ETA Motors':
            assert page.get_by_role('link',name='Visit existing eta-motors.com').get_attribute('href')=='https://www.eta-motors.com/'
            page.locator('.case-brand-showcase img').scroll_into_view_if_needed()
            page.wait_for_function('()=>document.querySelector(".case-brand-showcase img")?.naturalWidth===1536')
            assert 'not a launched redesign' in page.locator('.project-case').inner_text()
            assert page.get_by_role('link',name='View ETA Motors board full size').get_attribute('target')=='_blank'
        if name=='Gemüse Gutekunst':
            assert page.get_by_role('link',name='Visit existing gemuese-gutekunst.de').get_attribute('href')=='https://www.gemuese-gutekunst.de/'
            page.locator('.case-brand-showcase img').scroll_into_view_if_needed()
            page.wait_for_function('()=>document.querySelector(".case-brand-showcase img")?.naturalWidth===1536')
            assert 'invented mockups' in page.locator('.case-brand-showcase').inner_text()
            assert page.locator('.case-images img').get_attribute('src')=='/images/projects/gutekunst-original-home.webp'
            assert page.get_by_role('link',name='View Gemüse Gutekunst board full size').get_attribute('target')=='_blank'
        page.keyboard.press('Escape')
        assert page.get_by_role('dialog').count()==0
        page.wait_for_function('(name)=>document.activeElement?.getAttribute("aria-label")===`Explore ${name} project`',arg=name)
    for theme in ['light','dark']:
        page.evaluate('(t)=>{localStorage.setItem("moodiac-theme",t)}',theme)
        for width in [1440,390,320]:
            page.set_viewport_size({'width':width,'height':1000})
            page.goto('http://localhost:4200/about',wait_until='networkidle')
            page.locator('.brand-showcase').scroll_into_view_if_needed()
            page.wait_for_function('()=>document.querySelector(".brand-showcase img")?.naturalWidth===1536')
            assert page.get_by_role('link',name='View Moodiac board full size').get_attribute('target')=='_blank'
            assert 'Manrope' in page.locator('.brand-showcase figcaption').inner_text()
            assert not page.evaluate('document.documentElement.scrollWidth > innerWidth')
            if width!=320:
                page.locator('.brand-showcase').screenshot(path=f'/home/user/moodiac-brand-{theme}-{width}.png')
            page.get_by_role('button',name='Explore Tonzobeast project').click()
            page.locator('.case-brand-showcase img').first.scroll_into_view_if_needed()
            page.wait_for_function('()=>document.querySelector(".case-brand-showcase img")?.naturalWidth===1536')
            assert not page.get_by_role('dialog').evaluate('(e)=>e.scrollWidth>e.clientWidth')
            if width!=320:
                page.screenshot(path=f'/home/user/tonzobeast-brand-{theme}-{width}.png')
            page.keyboard.press('Escape')
            page.get_by_role('button',name='Explore Peter-Paul Altmann project').click()
            page.locator('.altmann-feature img').evaluate('(e)=>e.decode()')
            page.locator('.altmann-feature').screenshot(path=f'/home/user/altmann-case-{theme}-{width}.png')
            page.locator('.inline-brand-guide summary').click()
            page.locator('.altmann-palette').scroll_into_view_if_needed()
            assert not page.get_by_role('dialog').evaluate('(e)=>e.scrollWidth>e.clientWidth')
            if width!=320:
                page.screenshot(path=f'/home/user/altmann-guide-{theme}-{width}.png')
            page.keyboard.press('Escape')
    page.set_viewport_size({'width':1440,'height':1000})
    page.goto('http://localhost:4200/creative',wait_until='networkidle')
    page.get_by_role('button',name='Explore Moss & Matter design concept').click()
    assert page.get_by_role('dialog',name='Moss & Matter').is_visible()
    page.keyboard.press('Escape')
    page.goto('http://localhost:4200/websites',wait_until='networkidle')
    page.screenshot(path='/home/user/moodiac-v4-pricing.png',full_page=True)
    assert page.locator('.bundle-card').count()==3
    assert '€499' in page.locator('.bundle-grid').inner_text()
    page.get_by_role('button',name='USD',exact=True).click()
    assert '$499' in page.locator('.bundle-grid').inner_text()
    assert '$799' in page.locator('.bundle-grid').inner_text()
    page.locator('.billing-toggle button').nth(1).click()
    assert 'Let’s quote it' in page.locator('.care-plan').inner_text()
    page.get_by_role('button',name='EUR',exact=True).click()
    assert '€1,000' in page.locator('.care-plan').inner_text()
    page.get_by_role('link',name='Choose Full Brand Launch',exact=True).click()
    assert page.locator('.service-select .selected').inner_text().startswith('Full Brand Launch')
    assert page.locator('#budget').input_value()=='Full Brand Launch · €799 / $799'
    page.locator('#description').fill('I need a thoughtful website and visual brand for a new ceramics studio.')
    page.locator('.guided-brief summary').click()
    page.locator('#goals').fill('Launch the studio with clear product information.')
    page.locator('#audience').fill('Design-conscious homeware buyers')
    page.locator('#pivot').fill('Calm, tactile objects made by hand')
    page.locator('#content').fill('About, work, process, contact. Product photos ready.')
    page.get_by_role('button',name='Next: your details').click()
    page.locator('#name').fill('Test Person')
    page.locator('#email').fill('test@example.com')
    page.locator('#company').fill('Test Studio')
    page.get_by_role('button',name='Review my brief').click()
    email=unquote(page.get_by_role('link',name='Open email draft').get_attribute('href'))
    assert 'Full Brand Launch' in email and 'Calm, tactile objects' in email
    assert 'complete approved brief' in email
    page.locator('.email-preview summary').click()
    assert 'Test Studio' in page.get_by_role('textbox',name='Complete email draft to copy').input_value()
    with page.expect_download() as dl:
        page.get_by_role('link',name='Download the full briefing checklist').click()
    assert dl.value.suggested_filename=='moodiac-project-brief.txt'
    page.screenshot(path='/home/user/moodiac-v4-brief.png',full_page=True)
    page.goto('http://localhost:4200/start?service=Free%20brand%20audit',wait_until='networkidle')
    assert page.locator('#budget').input_value()=='Free brand audit · €0 / $0'
    assert not errors, errors
    print(json.dumps({'routes':results,'interactions':'theme persistence, archive dialogs, concepts, mobile nav, currencies, care billing, package selection, guided enquiry, email draft, checklist download, free audit passed','errors':errors},indent=2))
    browser.close()