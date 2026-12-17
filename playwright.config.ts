
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Directorio donde se encuentran los casos de prueba
  testDir: './tests',

  // Permite ejecutar pruebas independientes en paralelo
  fullyParallel: true,

  // Evita dejar test.only accidentalmente en CI
  forbidOnly: !!process.env.CI,

  // Reintentos únicamente en integración continua
  retries: process.env.CI ? 2 : 0,

  // Cantidad de workers
  workers: process.env.CI ? 1 : 2,

  // Generación de reporte HTML
  reporter: [
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never',
    }],
  ],

  // Configuraciones generales para las pruebas
  use: {

    // URL base de SauceDemo
    baseURL: 'https://www.saucedemo.com',

    // Captura de pantalla cuando una prueba falla
    screenshot: 'only-on-failure',

    // Conserva la traza cuando ocurre un fallo
    trace: 'retain-on-failure',

    // Resolución del navegador
    viewport: { width: 1366, height: 768 },

  },

  // Navegador de ejecución
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Tiempo máximo de ejecución de cada prueba
  timeout: 30_000,

  // Tiempo máximo de espera para las aserciones
  expect: {
    timeout: 5_000,
  },

});
