import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly authHeading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.authHeading = page.locator('.auth-container h2');
    this.emailInput = page.locator('#loginEmail');
    this.passwordInput = page.locator('#loginPassword');
    this.submitButton = page.locator('.auth-container form button[type="submit"]');
  }

  async open(): Promise<void> {
    await super.open();
    await this.navLogin.click();
    await this.authHeading.waitFor();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async emailValidationMessage(): Promise<string> {
    return this.emailInput.evaluate((el) => (el as HTMLInputElement).validationMessage);
  }
}