
const { test, expect } = require('@playwright/test');

// TY-UI-01: Verificar que la página principal abra correctamente.
test('TY-UI-01 - Open Home Page', async ({ page }) => {

  await page.goto('https://testyard.onrender.com/');

  await expect(page).toHaveURL(/testyard\.onrender\.com/);
  await expect(page.locator('body')).toBeVisible();

});


// TY-UI-02: Verificar el buscador de páginas.
test('TY-UI-02 - Verify Page Search', async ({ page }) => {

  await page.goto('https://testyard.onrender.com/');

  // Localizar el buscador por su texto de ayuda.
  const search = page.getByPlaceholder('Search pages…  ( / )');

  // Verificar que esté visible.
  await expect(search).toBeVisible();

  // Escribir una búsqueda.
  await search.fill('Playwright');

  // Verificar que el texto se haya escrito correctamente.
  await expect(search).toHaveValue('Playwright');

});


// TY-UI-03: Verificar la búsqueda de un laboratorio.
test('TY-UI-03 - Search for Playwright Lab', async ({ page }) => {

  await page.goto('https://testyard.onrender.com/');

  // Localizar el buscador principal.
  const search = page.getByPlaceholder('Search pages…  ( / )');

  // Escribir el nombre del laboratorio.
  await search.fill('Playwright');

  // Verificar que el encabezado Playwright lab esté disponible.
  await expect(page.getByRole('heading', { name: 'Playwright lab' })).toBeVisible();

});






 // TY-UI-04: Verificar el menú Frameworks & Learning.
test('TY-UI-04 - Verify Frameworks Menu', async ({ page }) => {

  await page.goto('https://testyard.onrender.com/');

  // Localizar el enlace del menú mediante su test ID.
  const menu = page.getByTestId('nav-frameworks');

  // Verificar que el enlace exista y esté visible.
  await expect(menu).toBeVisible();

  // Hacer clic en el enlace.
  await menu.click();

  // Verificar que se abra la página de Frameworks.
  await expect(page).toHaveURL(/\/practice\/frameworks/);

});

// TY-UI-05: Verificar que la tarjeta Locator Lab esté visible.
test('TY-UI-05 - Verify Locator Lab Card', async ({ page }) => {
  await page.goto('https://testyard.onrender.com/');

  // Buscar el título de la tarjeta Locator Lab.
  const locatorLab = page.getByRole('heading', {
    name: 'Locator Lab',
    exact: true
  });

  // Verificar que el título esté visible.
  await expect(locatorLab).toBeVisible();

  // Verificar que la tarjeta tenga su descripción.
  await expect(
    page.getByText(
      'One textbox for CSS, XPath, axes and every Playwright built-in locator, with live match checking.'
    )
  ).toBeVisible();
});