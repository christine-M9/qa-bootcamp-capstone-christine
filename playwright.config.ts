import { defineConfig, devices } from "@playwright/test";
import "dotenv/config";

export default defineConfig({
  testDir: "./tests",
  reporter: "list",
  // 60 seconds, not the default 30: the shared Toolshop API sometimes takes over 15 seconds
  // to answer (17.6 seconds on 10 December), and S2 used 29 of its 30 seconds on a good run.
  timeout: 60_000,
  use: {
    baseURL: process.env.TOOLSHOP_URL ?? "https://practicesoftwaretesting.com",
    // The Toolshop marks elements with data-test, so getByTestId reads that
    testIdAttribute: "data-test",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
