import test, { expect } from "@playwright/test";

test('It should login', async ({ page }) => {
  const url = 'https://example.com/login';
  await page.goto(url);

  const emailField = page.locator('#email');
  const email = 'toto@invalid.invalid';
  await emailField.fill(email);

  const passwordField = page.locator('#password');
  const password = 'P@ssw0rd_2K45!?';
  await passwordField.fill(password);

  const submitBtn = page.getByRole('button', { name: 'Submit' });
  await submitBtn.click();

  const welcomeMessage = 'Welcome back';
  await expect(page.getByText(welcomeMessage)).toBeVisible();
})