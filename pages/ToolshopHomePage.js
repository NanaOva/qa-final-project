const { expect } = require('@playwright/test');

class ToolshopHomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.handToolsCheckbox = page.locator(
      '[data-test="category-01M9SERPJDX6DE3MQ8ZAM5TMFF"]'
    );
  }

  async open() {
    await this.page.goto('https' + '://' + 'practicesoftwaretesting.com/');
  }

  async searchProduct(product) {
    await this.searchInput.fill(product);
    await this.searchInput.press('Enter');
  }

  async filterByCategory() {
    await this.handToolsCheckbox.check();
    await expect(this.handToolsCheckbox).toBeChecked();
  }
}

module.exports = { ToolshopHomePage };
