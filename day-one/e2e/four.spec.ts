import test from "@playwright/test";

test('It should login', async ({ page }) => {
  const loginPageBtn = page.getByRole('button', { name: 'Login' });
  await loginPageBtn.click();

  const emailField = page.locator('input[name="email"]');
  const email = 'test@eample.com';
  await emailField.fill(email);

  const passwordField = page.locator('input[name="password"]');
  const password = 'password123';
  await passwordField.fill(password);

  const submitBtn = page.getByRole('button', { name: 'Submit'});
  await submitBtn.click();
})