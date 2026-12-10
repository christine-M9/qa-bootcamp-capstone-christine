import { Page, Locator } from '@playwright/test';

// The home page of the Toolshop: sort, search and the product list.
// This class only finds elements and does actions. All checks stay in the tests.
export class ProductsPage {
  readonly page: Page;
  readonly sortSelect: Locator;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly searchCaption: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortSelect = page.getByRole('combobox', { name: 'sort' });
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    // The caption, names and prices have no role, so I use their data-test ids
    this.searchCaption = page.getByTestId('search-caption');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
  }

  // Waits until the first products show, so the page is ready before we sort or search.
  // It does not wait for the "load" event: on the live site that event sometimes never comes
  // (seen 3 times in repeated runs on 10 December), while the products are already on screen.
  async open() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.productNames.first().waitFor();
  }

  // Waits for the product list to reload after the sort is chosen
  async sortBy(label: string) {
    const listLoaded = this.page.waitForResponse(
      (response) => response.url().includes('/products') && response.request().method() !== 'OPTIONS',
    );
    await this.sortSelect.selectOption({ label });
    await listLoaded;
  }

  // Waits for the search response before going on
  async search(term: string) {
    const searchLoaded = this.page.waitForResponse(
      (response) => response.url().includes('/products/search') && response.request().method() !== 'OPTIONS',
    );
    await this.searchBox.fill(term);
    await this.searchButton.click();
    await searchLoaded;
  }

  async names(): Promise<string[]> {
    const names = await this.productNames.allTextContents();
    return names.map((name) => name.trim());
  }

  // "$14.15" becomes 14.15
  async prices(): Promise<number[]> {
    const prices = await this.productPrices.allTextContents();
    return prices.map((price) => Number(price.replace(/[^0-9.]/g, '')));
  }
}
