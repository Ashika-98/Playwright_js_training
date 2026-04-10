import { test, expect } from '@playwright/test';

test.skip('Dynamic Load Element- Wait for Selector', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/dynamic-loading/2');
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Start' }).click();
    await page.waitForSelector("//h4[normalize-space()='Hello World!']");
    await expect(page.locator("//h4[normalize-space()='Hello World!']")).toHaveText("Hello World!")
  });

  test('Dynamic Load Element- Wait for Load State with specific time', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/slow');
    await page.waitForTimeout(10000) // Forceful time 
    await expect(page.locator("//strong[normalize-space()='The slow task has finished. Thanks for waiting!']")).toHaveText("The slow task has finished. Thanks for waiting!")
  });