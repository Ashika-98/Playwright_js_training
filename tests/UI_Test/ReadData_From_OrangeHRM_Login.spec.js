import { readFileSync } from 'fs';
import { test, expect } from '@playwright/test';
// Reads the JSON file and saves it  
let objects = readFileSync('./tests/TestData/OrangeHRM_Login.json')
const users = JSON.parse(objects);

for (const [index, record] of users.entries()) {
  test(`OrangeHRM Login ${index}: ${record.uname} - ${record.Password}`, async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByRole('textbox', { name: 'Username' }).fill(record.uname);
    await page.getByRole('textbox', { name: 'Password' }).fill(record.Password);
    await page.getByRole('button', { name: 'Login' }).click();
    //await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toContainText(record.Exp_Result);  
   
});
}