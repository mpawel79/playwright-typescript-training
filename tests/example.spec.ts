import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

 // await page.route('https://conduit.productionready.io/api/tags', route => {
    await page.route('*/**/api/tags', route => {
    const tags = {
    "tags": [
        "automation",
        "playwright",

    ]
  }

    route.fulfill({
     // contentType: 'application/json',
      body: JSON.stringify(tags),
    });
  });


    // Code to run before each test
  await page.goto('https://angular.realworld.io/')
}
);

test('has title', async ({ page }) => {


  // Expect a title "to contain" a substring.
  await expect(page.locator('.navbar-brand')).toHaveText('conduit');
});
