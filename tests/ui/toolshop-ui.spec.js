// Importamos las herramientas de Playwright.
const { test, expect } = require('@playwright/test');

// TS-UI-01: Verificar que la página principal abra correctamente.
test('TS-UI-01 - Open Home Page', async ({ page }) => {

  // Abrir la página principal de Toolshop.
  await page.goto('https://practicesoftwaretesting.com/');

  // Verificar que la URL corresponda a Toolshop.
  await expect(page).toHaveURL(/practicesoftwaretesting\.com/);

  // Verificar que el contenido de la página esté visible.
  await expect(page.locator('body')).toBeVisible();
});

// TS-UI-02: Verificar que el buscador de productos funcione.
test('TS-UI-02 - Verify Product Search', async ({ page }) => {

  // Abrir la página principal.
  await page.goto('https://practicesoftwaretesting.com/');

  // Localizar el campo de búsqueda.
  const search = page.getByRole('textbox', { name: /search/i });

  // Verificar que el buscador esté visible.
  await expect(search).toBeVisible();

  // Escribir el nombre de un producto.
  await search.fill('pliers');

  // Verificar que el texto se haya ingresado.
  await expect(search).toHaveValue('pliers');
});

// TS-UI-03: Verificar los resultados de búsqueda de productos.
test('TS-UI-03 - Verify Product Search Results', async ({ page }) => {

  // Abrir la página principal.
  await page.goto('https://practicesoftwaretesting.com/');

  // Localizar el buscador.
  const search = page.getByRole('textbox', { name: /search/i });

  // Escribir el término de búsqueda.
  await search.fill('pliers');

  // Ejecutar la búsqueda.
  await search.press('Enter');

  // Verificar que aparezca al menos un producto.
  await expect(page.getByText('Combination Pliers')).toBeVisible();
});

// TS-UI-04: Verificar que se puedan consultar los detalles de un producto.
test('TS-UI-04 - Verify Product Details', async ({ page }) => {

  // Abrir la página principal.
  await page.goto('https://practicesoftwaretesting.com/');

  // Buscar un producto.
  const search = page.getByRole('textbox', { name: /search/i });
  await search.fill('pliers');
  await search.press('Enter');

  // Seleccionar el producto Combination Pliers.
  await page.getByText('Combination Pliers').click();

  // Verificar que se muestre el nombre del producto.
  await expect(
    page.getByRole('heading', { name: 'Combination Pliers' })
  ).toBeVisible();
});

// TS-UI-05: Verificar que se muestre el precio del producto.
test('TS-UI-05 - Verify Product Price', async ({ page }) => {

  // Abrir la página principal.
  await page.goto('https://practicesoftwaretesting.com/');

  // Buscar el producto.
  const search = page.getByRole('textbox', { name: /search/i });
  await search.fill('pliers');
  await search.press('Enter');

  // Abrir Combination Pliers.
  await page.getByText('Combination Pliers').click();

  // Verificar que el precio del producto esté visible.
  await expect(page.locator('[data-test="unit-price"]')).toBeVisible();
});
