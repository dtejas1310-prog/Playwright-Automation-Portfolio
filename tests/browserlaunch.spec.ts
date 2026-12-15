
import { test, expect, chromium } from '@playwright/test';

test('Launch Chromium and Search Product', async () => {

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    // Launch Amazon Website
    await page.goto('https://www.amazon.com/');

    console.log("1 - Navigation Completed");

    // Search Box Locator using getByRole
    const searchBox = page.getByRole('searchbox', {
        name: 'Search Amazon'
    });

    // Fill Product Name in Search Box
    await searchBox.fill('iPhone 17');

    console.log("2 - Product Name Entered");

    // Click on Search Button
    await page.getByRole('button', {
        name: 'Go',
        exact: true
    }).click();

    console.log("3 - Product Search Completed");

    // Verify Search Results
    await expect(page).toHaveURL(/iPhone/);

    console.log("4 - Search Results Displayed");

    await page.waitForTimeout(5000);

    await browser.close();

});
