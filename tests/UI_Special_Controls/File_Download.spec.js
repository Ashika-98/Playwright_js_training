import { test, expect } from '@playwright/test';
import { existsSync, mkdirSync, readFileSync } from 'fs';
import { join } from 'path';

test('Download and verify content of file.txt', async ({ page }) => {
    const downloadDir = join(__dirname, '../../TestData/Downloads');

    // Ensure download directory exists
    if (!existsSync(downloadDir)) {
        mkdirSync(downloadDir, { recursive: true });
    }

    await page.goto('https://the-internet.herokuapp.com/download');

    // ✅ Proper download handling
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.click('text=testfile.txt')   // updated to txt file
    ]);

    const fileName = download.suggestedFilename();
    const filePath = join(downloadDir, fileName);

    // Save the file
    await download.saveAs(filePath);

    // ✅ Verify file exists
    expect(existsSync(filePath)).toBeTruthy();

    // ✅ Read TXT content
    const fileContent = readFileSync(filePath, 'utf-8');

    console.log(`File Content:\n${fileContent}`);

    // ✅ Assertion (your expected text)
    expect(fileContent).toContain('hi hello good morning');

    // Cleanup (optional)
    // fs.unlinkSync(filePath);
});