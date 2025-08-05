import { expect, test } from '@playwright/test';

test.describe('Navigate to a page and close it afterward', () => {

  test.beforeEach(({ browser }) => {
    page = await browser.newContext({
      timezoneId: ''
    })
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  })

  test('It should go to "Example.com"', async ({ page }) => {
    const url = 'https://www.example.com/';
    await page.goto(url);

    const heading = page.getByRole('heading', { name: 'Example Domain'});
    await expect(heading).toBeVisible();
  })
})