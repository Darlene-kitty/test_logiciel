
import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.getByRole('link', { name: 'Signup / Login' });
    this.emailInput = page.locator('[data-qa="login-email"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByText('Your email or password is incorrect');
    // await page.getByRole('textbox', { name: 'Password' }).click();
    //  await page.locator('form').filter({ hasText: 'Your email or password is' }).getByPlaceholder('Email Address').click();

  }

  async goto() {
    await this.page.goto('https://automationexercise.com/');
  }

  async goToLoginPage() {
    await this.loginLink.click();
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage;
  }
}