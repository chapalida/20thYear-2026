import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: "http://localhost:8080" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 720 } } },
    { name: "phone-portrait", use: { viewport: { width: 390, height: 844 } } },
    { name: "phone-landscape", use: { viewport: { width: 844, height: 390 } } },
  ],
  webServer: {
    command: "npm start",
    url: "http://localhost:8080",
    reuseExistingServer: !process.env.CI,
  },
});
