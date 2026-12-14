import asyncio, json
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True, executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        page = await browser.new_page(viewport={'width': 1440, 'height': 1000})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        await page.goto('http://localhost:4200/')
        trigger = page.locator('.language-current')
        popup = page.locator('.language-dropdown')
        assert (await trigger.inner_text()).replace('\n', '') == 'EN⌄'
        assert not await popup.is_visible()
        await trigger.hover()
        assert await popup.is_visible()
        assert await popup.get_by_role('menuitem').count() == 2
        await popup.get_by_role('menuitem', name='DE Deutsch').click()
        assert await page.locator('html').get_attribute('lang') == 'de'
        assert not await popup.is_visible(), 'Selection must close while pointer stays in menu'
        assert (await trigger.inner_text()).replace('\n', '') == 'DE⌄'
        await page.reload()
        assert await page.locator('html').get_attribute('lang') == 'de'
        await page.mouse.move(0, 500)
        await trigger.focus()
        await trigger.press('ArrowDown')
        assert await popup.is_visible()
        await page.wait_for_function('document.activeElement.getAttribute("role")==="menuitem"')
        await page.keyboard.press('End')
        assert await page.evaluate('document.activeElement.lang') == 'el'
        await page.keyboard.press('Enter')
        assert await page.locator('html').get_attribute('lang') == 'el'
        assert not await popup.is_visible()
        await trigger.press('ArrowDown')
        await page.keyboard.press('Escape')
        assert not await popup.is_visible()
        await trigger.click()
        await page.locator('h1').click()
        assert not await popup.is_visible()

        checks = 0
        for language in ['en', 'de', 'el']:
            for theme in ['light', 'dark']:
                for width in [320, 390, 768, 1440]:
                    await page.set_viewport_size({'width': width, 'height': 1000})
                    await page.evaluate('([language,theme]) => { localStorage.setItem("moodiac-language",language); localStorage.setItem("moodiac-theme",theme); }', [language, theme])
                    for route in ['/', '/about', '/creative', '/websites', '/start']:
                        await page.goto('http://localhost:4200' + route)
                        await page.locator('h1').wait_for()
                        assert await page.locator('html').get_attribute('lang') == language
                        assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (language,theme,width,route)
                        assert not await popup.is_visible()
                        assert await page.evaluate('Array.from(document.images).filter(im=>im.complete&&im.naturalWidth===0).length') == 0
                        await page.evaluate('window.scrollTo({top:800,behavior:"instant"})')
                        box = await page.locator('header').bounding_box()
                        assert box and abs(box['y'] - (8 if width <= 760 else 12)) < 2, (language,theme,width,route,box)
                        glass = await page.locator('header').evaluate('''(el) => {
                            const s=getComputedStyle(el), p=getComputedStyle(el,'::before');
                            return {blur:p.backdropFilter,background:p.backgroundColor,mask:p.maskImage,border:s.borderTopWidth,radius:s.borderRadius,opacity:s.opacity,shadow:s.boxShadow,control:getComputedStyle(el.querySelector('.language-current')).opacity};
                        }''')
                        assert glass['blur'] == 'blur(32px) saturate(1.15)', glass
                        assert '0.382' in glass['background'], glass
                        assert 'linear-gradient' in glass['mask'], glass
                        assert glass['border'] == '0px' and glass['shadow'] == 'none', glass
                        assert glass['radius'] == ('14px' if width <= 760 else '18px'), glass
                        assert glass['opacity'] == glass['control'] == '1', glass
                        if language == 'el':
                            assert 'προϋπολογ' not in (await page.locator('body').inner_text()).lower()
                            if route == '/':
                                assert 'Μικρά μπάτζετ.' in await page.locator('h1').inner_text()
                        if route == '/about':
                            text = await page.locator('main').inner_text()
                            assert 'Wix archive' not in text and 'not a current office photograph' not in text
                        checks += 1
                    await page.goto('http://localhost:4200/about')
                    await page.locator('.portfolio-1').click()
                    dialog = page.locator('dialog')
                    assert await dialog.is_visible()
                    assert await dialog.locator('.altmann-selected img').count() == 2
                    assert not await dialog.locator('.altmann-full-board').first.is_visible()
                    await dialog.locator('details').first.locator('summary').click()
                    assert await dialog.locator('.altmann-full-board').first.is_visible()
                    assert await dialog.evaluate('(el)=>el.scrollWidth<=el.clientWidth'), (language,theme,width,'dialog')
                    await dialog.locator('.altmann-full-board').last.scroll_into_view_if_needed()
                    await page.wait_for_function('Array.from(document.querySelectorAll("dialog img")).filter(im=>im.complete&&im.naturalWidth===0).length===0')
                    if width in [390, 1440] and language == 'en':
                        await dialog.locator('details').first.locator('summary').click()
                        await dialog.evaluate('(el)=>el.scrollTo(0,0)')
                        await page.screenshot(path=f'/home/user/moodiac-altmann-v7-{theme}-{width}.png')
                    await page.keyboard.press('Escape')

        # Touch has no hover: one tap opens, selection switches and collapses.
        mobile = await browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        await mobile.goto('http://localhost:4200/')
        await mobile.locator('.language-current').tap()
        assert await mobile.locator('.language-dropdown').is_visible()
        await mobile.get_by_role('menuitem', name='GR Ελληνικά').tap()
        assert not await mobile.locator('.language-dropdown').is_visible()
        assert await mobile.locator('html').get_attribute('lang') == 'el'
        await mobile.reload()
        assert await mobile.locator('html').get_attribute('lang') == 'el'
        await mobile.emulate_media(reduced_motion='reduce')
        await mobile.evaluate('window.scrollTo({top:700,behavior:"instant"})')
        await mobile.screenshot(path='/home/user/moodiac-language-v7-mobile.png')
        await mobile.locator('.menu-button').tap()
        assert await mobile.locator('nav').is_visible()
        await mobile.screenshot(path='/home/user/moodiac-floating-menu-mobile.png')
        await page.set_viewport_size({'width': 1440, 'height': 1000})
        await page.emulate_media(reduced_motion='reduce')
        for theme in ['light', 'dark']:
            await page.evaluate('theme=>{localStorage.setItem("moodiac-theme",theme);localStorage.setItem("moodiac-language","el")}', theme)
            await page.goto('http://localhost:4200/about')
            await page.evaluate('window.scrollTo({top:700,behavior:"instant"})')
            await page.wait_for_function('window.scrollY>600')
            await page.locator('.language-current').hover()
            await page.screenshot(path=f'/home/user/moodiac-v8-header-{theme}.png')
            await page.set_viewport_size({'width':390,'height':844})
            await page.evaluate('window.scrollTo({top:700,behavior:"instant"})')
            await page.mouse.move(0,500)
            await page.screenshot(path=f'/home/user/moodiac-v8-header-{theme}-mobile.png')
            await page.set_viewport_size({'width':1440,'height':1000})
        assert not errors, errors
        print(json.dumps({'route_checks': checks, 'menu': 'hover, tap, keyboard, persistence, immediate close, outside close passed', 'altmann': '24 responsive/theme/language dialog checks passed', 'errors': errors}, indent=2))
        await browser.close()

asyncio.run(main())