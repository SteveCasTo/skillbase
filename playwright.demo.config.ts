import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/demo",
  use: {
    baseURL: "http://127.0.0.1:4361",
    ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? {
          launchOptions: {
            executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
          },
        }
      : {}),
  },
  webServer: {
    command: "bun scripts/serve-static-demo.ts",
    url: "http://127.0.0.1:4361",
    timeout: 30000,
    reuseExistingServer: false,
  },
});
