import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface JobFormData {
  title: string;
  company: string;
  location: string;
  jobType: string;
  category: string;
  description: string;
  requirements: string;
  status: 'open' | 'closed' | 'draft';
}

export class DashboardPage extends BasePage {
  readonly heading: Locator;
  // jobseeker
  readonly applicationRows: Locator;
  // employer
  readonly postJobButton: Locator;
  readonly jobRows: Locator;
  readonly receivedRows: Locator;
  readonly formSubmit: Locator;
  // admin
  readonly statsCard: Locator;
  readonly usersCard: Locator;
  readonly userRows: Locator;
  readonly loadError: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('.page-title');
    this.applicationRows = page.locator('.dash-card', { hasText: 'My Applications' }).locator('tbody tr');
    this.postJobButton = page.getByRole('button', { name: '+ Post a Job' });
    this.jobRows = page.locator('.dash-card', { hasText: 'My Job Postings' }).locator('tbody tr');
    this.receivedRows = page.locator('.dash-card', { hasText: 'Received Applications' }).locator('tbody tr');
    this.formSubmit = page.locator('#jobModal form button[type="submit"]');
    this.statsCard = page.locator('.dash-card', { hasText: 'Platform Stats' });
    this.usersCard = page.locator('.dash-card', { hasText: 'Users (' });
    this.userRows = this.usersCard.locator('tbody tr');
    this.loadError = page.locator('#dashContent .empty');
  }

  async openFromNav(): Promise<void> {
    await this.navDashboard.click();
    await this.heading.waitFor();
  }

  async postJob(data: JobFormData): Promise<void> {
    await this.postJobButton.click();
    await this.page.locator('#jfTitle').fill(data.title);
    await this.page.locator('#jfCompany').fill(data.company);
    await this.page.locator('#jfLocation').fill(data.location);
    await this.page.locator('#jfType').selectOption(data.jobType);
    await this.page.locator('#jfCategory').fill(data.category);
    await this.page.locator('#jfDescription').fill(data.description);
    await this.page.locator('#jfRequirements').fill(data.requirements);
    await this.page.locator('#jfStatus').selectOption(data.status);
    await this.formSubmit.click();
  }

  async deleteJob(title: string): Promise<void> {
    this.page.once('dialog', (dialog) => void dialog.accept());
    await this.jobRows.filter({ hasText: title }).getByRole('button', { name: 'Delete' }).click();
  }

  async setApplicationStatus(applicantName: string, status: string): Promise<void> {
    await this.receivedRows.filter({ hasText: applicantName }).locator('select').selectOption(status);
  }

  applicationStatusBadge(applicantName: string): Locator {
    return this.receivedRows.filter({ hasText: applicantName }).locator('.status-badge');
  }
    async editJobTitle(currentTitle: string, newTitle: string): Promise<void> {
    await this.jobRows.filter({ hasText: currentTitle }).getByRole('button', { name: 'Edit' }).click();
    await this.page.locator('#jfTitle').fill(newTitle);
    await this.formSubmit.click();
  }
}