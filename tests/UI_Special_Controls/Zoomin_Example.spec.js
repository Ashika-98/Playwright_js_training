import { test, expect } from '@playwright/test';

test('Verify that User is able to login with Valid Credentials in Demo WebShop', async ({ page }) => {

  await page.goto("https://demowebshop.tricentis.com/");

  // 🔍 Apply Zoom In (150%)
  await page.evaluate(() => {
    document.body.style.zoom = '150%';
  });
await page.waitForTimeout(5000); // Just to visually confirm the zoom effect
 
 //Login to application
  await page.getByRole('link', { name: 'Log in' }).click();

  await page.getByRole('textbox', { name: 'Email:' }).fill('abhinay.dixit@hotmail.com');
  await page.getByRole('textbox', { name: 'Password:' }).fill('test@1234');
  await page.getByRole('button', { name: 'Log in' }).click();

  // ✅ Validation after login
  await expect(page.locator('body')).toContainText('Log out');

  // 🔎 Optional: Reset Zoom to 80%
  await page.evaluate(() => {
    document.body.style.zoom = '80%';
  });
  await page.waitForTimeout(5000); // Just to visually confirm the zoom effect
  // 🚪 Logout
  await page.getByRole('link', { name: 'Log out' }).click();

  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
});