class ToolshopLoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('input[type="submit"]');
  }

  async open() {
    await this.page.goto('https' + '://' + 'practicesoftwaretesting.com/auth/login');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { ToolshopLoginPage };
