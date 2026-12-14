
// Importamos la función de configuración de Playwright.
const { defineConfig } = require('@playwright/test');

// Configuración general del proyecto.
module.exports = defineConfig({

  // Carpeta donde se encuentran todas las pruebas.
  testDir: './tests',

  // Permite ejecutar varias pruebas al mismo tiempo.
  fullyParallel: true,

  // En GitHub Actions, evita que se ejecuten pruebas marcadas como exclusivas.
  forbidOnly: !!process.env.CI,

  // Si una prueba falla en CI, se vuelve a intentar dos veces.
  // Localmente no se realizan reintentos.
  retries: process.env.CI ? 2 : 0,

  // En CI utilizamos un solo proceso para ejecutar las pruebas.
  workers: process.env.CI ? 1 : undefined,

  // Configuración de los reportes.
  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'reports/playwright-report',
      open: 'never'
    }]
  ],

  // Carpeta donde se guardan los resultados y evidencias.
  outputDir: 'reports/test-results',

  // Configuración que utilizarán las pruebas.
  use: {

    // Utilizamos Chromium como navegador.
    browserName: 'chromium',

    // Ejecutamos el navegador sin abrir una ventana visual.
    headless: true,

    // Guarda información de seguimiento cuando una prueba falla.
    trace: 'retain-on-failure',

    // Toma una captura de pantalla cuando una prueba falla.
    screenshot: 'only-on-failure',

    // Conserva el video de las pruebas que fallan.
    video: 'retain-on-failure'
  }
});
