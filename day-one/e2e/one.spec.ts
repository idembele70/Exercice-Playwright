import { expect, test } from '@playwright/test';

test('It should open "Sign up" page', async ({ page }) => {
  const URL = 'https://example.com';
  await page.goto(URL);
  const signUpBtn = page.getByRole('button', { name: 'Sign up' })
  await signUpBtn.click();
  await expect(page).toHaveURL(/\/register$/);
})