import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname),
      'server-only': path.resolve(__dirname, 'tests/server-only-stub.ts'),
    },
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    globalSetup: ['tests/global-setup.ts'],
    fileParallelism: false,
    env: {
      DATABASE_URL: 'file:./test.db',
      SITE_URL: 'http://localhost:3000',
      STRIPE_SECRET_KEY: 'sk_test_fake_key_for_unit_tests',
      STRIPE_WEBHOOK_SECRET: 'whsec_fake_secret_for_unit_tests',
    },
  },
});
