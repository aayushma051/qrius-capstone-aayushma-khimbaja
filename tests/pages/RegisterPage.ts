import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { NewUser } from '../fixtures/data';

export class RegisterPage extends BasePage {
  readonly authHeading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly roleSelect: Locator;
  readonly phoneInput: Locator;
  readonly companyGroup: Locator;
  readonly companyInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.authHeading = page.locator('.auth-container h2');
    this.nameInput = page.locator('#regName');
    this.emailInput = page.locator('#regEmail');
    this.passwordInput = page.locator('#regPassword');
    this.roleSelect = page.locator('#regRole');
    this.phoneInput = page.locator('#regPhone');
    this.companyGroup = page.locator('#companyGroup');
    this.companyInput = page.locator('#regCompany');
    this.submitButton = page.locator('.auth-container form button[type="submit"]');
  }

  async open(): Promise<void> {
    await super.open();
    await this.navSignUp.click();
    await this.authHeading.waitFor();
  }

  async register(user: NewUser): Promise<void> {
    await this.nameInput.fill(user.full_name);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.roleSelect.selectOption(user.role);
    if (user.phone) await this.phoneInput.fill(user.phone);
    if (user.role === 'employer' && user.company) await this.companyInput.fill(user.company);
    await this.submitButton.click();
  }
}