import test, { expect } from "@playwright/test";

  test('It should fulfill all requests with 404 responses', async ({ page }) => {
    const body = {
      id: 1,
      name: 'Ibrahim',
    }
    await page.route('**/api/user', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(body),
      });
    });
    await page.goto('https://example.com');

    const json = await page.evaluate(async () => {
      const res = await fetch('/api/user');
      return res.json()
    })
    expect(json).toEqual(body);
  });