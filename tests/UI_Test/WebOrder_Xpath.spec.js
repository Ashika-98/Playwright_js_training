import { test, expect } from '@playwright/test';

test.describe('Demo Web Shop Feature Test', () => {
    let page;
    test.beforeAll('Login and Validate Home Page', async ({ browser }) => {
        page = await browser.newPage();
        await page.goto('https://demowebshop.tricentis.com/');
        await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
        await page.getByRole('link', { name: 'Log in' }).click();
        await page.getByRole('textbox', { name: 'Email:' }).fill('AniTest@test.com');
        // await page.getByRole('textbox', { name: 'Email:' }).fill(process.env.USER_NAME);
        await page.getByRole('textbox', { name: 'Password:' }).fill('Dws@12345');
        // await page.getByRole('textbox', { name: 'Password:' }).fill(process.env.PASSWORD);
        await page.getByRole('button', { name: 'Log in' }).click();
        await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    });

    test('Add Simple Computer and Validate Shopping Cart', async () => {
        await page.locator('//div[@class="listbox"]//a[@href="/computers"]').click();
        await page.locator('//div[@class="page category-page"]//h2//a[@href="/desktops"]').click();
        await expect(page.locator('body')).toContainText('Simple Computer');
        await page.locator('//div[@class="product-item"]//h2//a[@href="/simple-computer"]/../..//input[@value="Add to cart"]').click();
        await expect(page.getByRole('heading', { name: 'Simple Computer' })).toBeVisible();
        await expect(page.getByText('Availability: In stock')).toBeVisible();
        await page.getByRole('radio', { name: 'Slow' }).check();
        await page.getByRole('checkbox', { name: 'Office Suite' }).check();
        await page.locator('#add-to-cart-button-75').click();
        await expect(page.getByText('The product has been added to your shopping cart', { exact: true })).toBeVisible();
        await page.locator('#topcartlink').click();
        await expect(page.locator('body')).toContainText('Simple Computer');
        await expect(page.getByRole('cell', { name: 'Simple Computer Processor:' })).toBeVisible();
    });

    test('Edit Configuration and Validate the changes', async () => {
        await page.getByRole('link', { name: 'Edit' }).click();
        await page.getByRole('checkbox', { name: 'Image Viewer' }).check();
        await page.getByRole('button', { name: 'Update' }).click();
        await expect(page.getByText('The product has been added to')).toBeVisible();
        await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
        await expect(page.locator('body')).toContainText('Processor: SlowRAM: 2 GBHDD: 320 GBSoftware: Image ViewerSoftware: Office Suite');
    });
    
    test('Remove the product from cart and validate', async () => {
        await page.locator('input[name="removefromcart"]').check();
        await page.getByRole('button', { name: 'Update shopping cart' }).click();
        await expect(page.getByRole('cell', { name: 'Simple Computer Processor:' })).not.toBeVisible();
        await expect(page.getByText('Your Shopping Cart is empty!')).toBeVisible();
    });

    test.afterAll('Logout from the application', async () => {
        await page.getByRole('link', { name: 'Log out' }).click();
        await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
    });
});
