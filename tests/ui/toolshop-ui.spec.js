const { test, expect } = require('@playwright/test');
const { ToolshopHomePage } = require('../../pages/ToolshopHomePage');
const { ToolshopLoginPage } = require('../../pages/ToolshopLoginPage');

// TS-UI-01: Abrir la página principal.
test('TS-UI-01 - Open Home Page', async ({ page }) => {
  const home = new ToolshopHomePage(page);

  await home.open();

  await expect(page).toHaveURL(/practicesoftwaretesting\.com/);
  await expect(page.locator('body')).toBeVisible();
});

// TS-UI-02: Buscar un producto.
test('TS-UI-02 - Search Product', async ({ page }) => {
  const home = new ToolshopHomePage(page);

  await home.open();
  await home.searchProduct('pliers');

  await expect(page.getByText('Combination Pliers')).toBeVisible();
});

// TS-UI-03: Filtrar productos por categoría.
test('TS-UI-03 - Filter Products by Category', async ({ page }) => {
  const home = new ToolshopHomePage(page);

  await home.open();
  await home.filterByCategory();

  await expect(home.handToolsCheckbox).toBeChecked();
});

// TS-UI-04: Iniciar sesión con credenciales válidas.
test('TS-UI-04 - Login with Valid Credentials', async ({ page }) => {
  const login = new ToolshopLoginPage(page);

  await login.open();
  await login.login(
    'customer@practicesoftwaretesting.com',
    'welcome01'
  );

  await expect(page).toHaveURL(/account/);
});

// TS-UI-05: Intentar iniciar sesión con credenciales incorrectas.
test('TS-UI-05 - Login with Invalid Credentials', async ({ page }) => {
  const login = new ToolshopLoginPage(page);

  await login.open();
  await login.login(
    'customer@practicesoftwaretesting.com',
    'WrongPassword123!'
  );

  await expect(
    page.getByText(/invalid|incorrect|wrong|failed/i).first()
  ).toBeVisible();
});
