import { defineConfig } from '@playwright/test';

const PUERTO = 4399;

// Prueba lo compilado: correr `npm run build` antes de `npm run test:e2e`
export default defineConfig({
  testDir: 'tests',
  use: { baseURL: `http://127.0.0.1:${PUERTO}` },
  webServer: {
    command: `npm run preview -- --port ${PUERTO} --host 127.0.0.1`,
    url: `http://127.0.0.1:${PUERTO}`,
    reuseExistingServer: false,
    timeout: 90_000,
  },
});
