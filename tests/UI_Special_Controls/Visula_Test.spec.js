import { test, expect } from '@playwright/test';

test.describe('Visual Regression Testing Example', () => {
 
  test.only('Full Page Snapshot', async ({ page }) => {
    //await page.setViewportSize({ width: 1435, height: 764 });
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(5000)
    expect(await page.screenshot()).toMatchSnapshot('OrangeHRM_Login_Page.png')
  })
  
  test('Single Element Snapshot', async ({ page }) => {
    //await page.setViewportSize({ width: 1236, height: 664 });
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(5000) 
    const pageElement = page.locator("//button[@type='submit']")
    expect(await pageElement.screenshot()).toMatchSnapshot('LoginButton.png')
  })

    test('Application Logo Snapshot', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(5000) 
    const LogoElement = page.locator("//img[@alt='company-branding']")
    expect(await LogoElement.screenshot()).toMatchSnapshot('ApplicationLogo.png')
  })
})
