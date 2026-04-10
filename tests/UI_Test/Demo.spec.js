

import { readFileSync } from 'fs';
import { test, expect } from '@playwright/test';
// Reads the JSON file and saves it  
let objects = readFileSync('./tests/TestData/Demo.json')
const users = JSON.parse(objects);

for (const [index, record] of users.entries()) {
  test(`Web Order Login ${index}: ${record.uname} - ${record.Password} - ${record.Exp_Result}`, async ({ page }) => {
    let result = record.Exp_Result;
    let role = record.role;
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.getByRole('link', {name: 'Log in'}).click();
    await page.getByRole('textbox', { name: 'Email' }).fill(record.uname);
    await page.getByRole('textbox', { name: 'Password' }).fill(record.Password);
    await page.getByRole('button', { name: 'Log in' }).click();
    
    
    switch (role) {
        case "Credential Scenario":
            await expect(page.locator('.message-error li')).toHaveText(result)
            
            break;
    
        
        case "Username Scenario":
            await expect(page.locator(".field-validation-error span")).toHaveText(result)

            break;
           
        case "" :
            await expect(page.getByRole('link', {name: 'Register'})).not.toHaveText(result)
            
            break;
    }
   
});
}


