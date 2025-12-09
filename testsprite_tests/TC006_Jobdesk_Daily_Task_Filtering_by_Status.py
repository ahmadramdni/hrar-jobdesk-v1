import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None
    
    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()
        
        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )
        
        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)
        
        # Open a new page in the browser context
        page = await context.new_page()
        
        # Navigate to your target URL and wait until the network request is committed
        await page.goto("http://localhost:5174", wait_until="commit", timeout=10000)
        
        # Wait for the main page to reach DOMContentLoaded state (optional for stability)
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=3000)
        except async_api.Error:
            pass
        
        # Iterate through all iframes and wait for them to load as well
        for frame in page.frames:
            try:
                await frame.wait_for_load_state("domcontentloaded", timeout=3000)
            except async_api.Error:
                pass
        
        # Interact with the page elements to simulate user flow
        # -> Click the Jobdesk tab to navigate to the Jobdesk page
        frame = context.pages[-1]
        # Click the Jobdesk tab to navigate to the Jobdesk page
        elem = frame.locator('xpath=html/body/div/aside/nav/a[3]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click the 'To Do' status filter tab to filter tasks by 'To Do' status
        frame = context.pages[-1]
        # Click the 'To Do' status filter tab to filter tasks by 'To Do' status
        elem = frame.locator('xpath=html/body/div/main/div[2]/div[2]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click the 'In Progress' tab to test if filtering works for that status
        frame = context.pages[-1]
        # Click the 'In Progress' status filter tab to test filtering by 'In Progress' status
        elem = frame.locator('xpath=html/body/div/main/div[2]/div[3]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click the 'Completed' tab to verify if filtering works correctly for the 'Done' status
        frame = context.pages[-1]
        # Click the 'Completed' status filter tab to test filtering by 'Done' status
        elem = frame.locator('xpath=html/body/div/main/div[2]/div[4]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        await expect(frame.locator('text=Schedule interview with site supervisor').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Andi - Recruitment').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=To Do').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Review candidates for Mining Engineer').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Sari - HR Team').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=In Progress').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Update job posting on portal').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Prepare onboarding docs for new hire').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Maya - Admin').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Done').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    