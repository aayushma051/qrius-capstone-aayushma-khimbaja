import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly locationFilter: Locator;
  readonly typeFilter: Locator;
  readonly categoryFilter: Locator;
  readonly sortFilter: Locator;
  readonly jobCards: Locator;
  readonly jobTitles: Locator;
  readonly emptyState: Locator;
  readonly paginationButtons: Locator;
  readonly prevButton: Locator;
  readonly nextButton: Locator;
  readonly statNumbers: Locator;
  readonly modal: Locator;
  readonly modalTitle: Locator;
  readonly modalContent: Locator;
  readonly modalClose: Locator;
  readonly modalImage: Locator;
  readonly applyButton: Locator;
  readonly coverLetter: Locator;
  readonly loginPrompt: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#searchInput');
    this.searchButton = page.locator('.search-bar button');
    this.locationFilter = page.locator('#filterLocation');
    this.typeFilter = page.locator('#filterType');
    this.categoryFilter = page.locator('#filterCategory');
    this.sortFilter = page.locator('#filterSort');
    this.jobCards = page.locator('#jobList .job-card');
    this.jobTitles = page.locator('#jobList .job-card h3');
    this.emptyState = page.locator('#jobList .empty');
    this.paginationButtons = page.locator('#pagination button');
    this.prevButton = page.locator('#pagination').getByRole('button', { name: 'Prev' });
    this.nextButton = page.locator('#pagination').getByRole('button', { name: 'Next' });
    this.statNumbers = page.locator('#statsBar .stat-num');
    this.modal = page.locator('#jobModal');
    this.modalTitle = page.locator('#jobModal h2');
    this.modalContent = page.locator('#modalContent');
    this.modalClose = page.locator('#jobModal .modal-close');
    this.modalImage = page.locator('#jobModal img');
    this.applyButton = page.locator('#jobModal .btn-apply');
    this.coverLetter = page.locator('#coverLetter');
    this.loginPrompt = page.locator('#modalContent').getByRole('link', { name: 'Login as a job seeker' });
  }

  async open(): Promise<void> {
    await super.open();
    await this.waitForJobs();
  }

  async waitForJobs(): Promise<void> {
    await this.page.locator('#jobList .loading').waitFor({ state: 'hidden' });
  }

  async search(text: string): Promise<void> {
    await this.searchInput.fill(text);
    await this.searchButton.click();
    await this.waitForJobs();
  }

  async searchWithEnterKey(text: string): Promise<void> {
    await this.searchInput.fill(text);
    await this.searchInput.press('Enter');
  }

  async filterCategory(value: string): Promise<void> {
    await this.categoryFilter.selectOption(value);
    await this.waitForJobs();
  }

  async filterType(value: string): Promise<void> {
    await this.typeFilter.selectOption(value);
    await this.waitForJobs();
  }

  async sortBy(value: string): Promise<void> {
    await this.sortFilter.selectOption(value);
    await this.waitForJobs();
  }

  async goToPage(pageNumber: number): Promise<void> {
    await this.page
      .locator('#pagination button', { hasText: new RegExp(`^${pageNumber}$`) })
      .click();
    await this.waitForJobs();
  }

  cardByTitle(title: string): Locator {
    return this.jobCards.filter({ hasText: title });
  }

  async openJob(title: string): Promise<void> {
    await this.cardByTitle(title).first().click();
    await this.modalTitle.waitFor();
  }

  async openFirstJob(): Promise<void> {
    await this.jobCards.first().click();
    await this.modalTitle.waitFor();
  }

  async applyWithCoverLetter(text: string): Promise<void> {
    await this.coverLetter.fill(text);
    await this.applyButton.click();
  }

  // True if the search box has a real label (label[for], aria-label or aria-labelledby). A placeholder alone is not a label.
  async searchInputHasExplicitLabel(): Promise<boolean> {
    return this.searchInput.evaluate((el) => {
      const id = el.getAttribute('id');
      const hasLabelFor = id ? document.querySelector(`label[for="${id}"]`) !== null : false;
      return hasLabelFor || el.hasAttribute('aria-label') || el.hasAttribute('aria-labelledby');
    });
  }

  async modalHeadingLevels(): Promise<number[]> {
    return this.modal
      .locator('h1, h2, h3, h4, h5, h6')
      .evaluateAll((els) => els.map((el) => Number(el.tagName.substring(1))));
  }

  // Any <img> inside a card title means HTML from the job title was injected into the page.
  injectedImageInTitle(title: string): Locator {
    return this.cardByTitle(title).locator('h3 img');
  }
}