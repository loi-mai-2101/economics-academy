import { defineConfig, devices } from '@playwright/test';
// Test chạy trên đúng tệp sẽ đưa lên web: dist-single/index.html (npm run build:single).
export default defineConfig({
  testDir: 'tests/e2e', fullyParallel: true, forbidOnly: !!process.env.CI, reporter: 'list',
  projects: [
    { name: 'máy tính', use: { ...devices['Desktop Chrome'] } },
    { name: 'điện thoại', use: { ...devices['Pixel 7'] }, testMatch: /resume/ },
  ],
});
