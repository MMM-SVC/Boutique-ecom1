import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // Nécessite `npm run build` au préalable. Aucune clé Stripe : le paiement doit échouer proprement.
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: false,
    env: { DATABASE_URL: 'file:./e2e.db', SITE_URL: `http://localhost:${PORT}`, STRIPE_SECRET_KEY: '', STRIPE_WEBHOOK_SECRET: '' },
  },
});
