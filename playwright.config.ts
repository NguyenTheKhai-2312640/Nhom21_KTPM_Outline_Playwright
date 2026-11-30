// playwright.config.ts
// Cấu hình chung cho Visual Regression Testing.
// Mục tiêu: ảnh ổn định, baseline dễ so sánh, giảm nhiễu do render.

import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
import path from "node:path";

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";
const storageState = process.env.PLAYWRIGHT_STORAGE_STATE;
const resolvedStorageState = storageState
  ? path.resolve(storageState)
  : undefined;

if (resolvedStorageState && !existsSync(resolvedStorageState)) {
  throw new Error(
    `PLAYWRIGHT_STORAGE_STATE does not exist: ${resolvedStorageState}`
  );
}

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  fullyParallel: false,

  projects: [
    {
      name: "setup",
      testMatch: /auth\.setup\.spec\.ts/,
    },
    {
      name: "vrt",
      testMatch: /visual-regression\.spec\.ts/,
      dependencies: ["setup"],
      use: {
        storageState: "tests/.auth/user.json",
      },
    },
  ],

  webServer: {
    command: "yarn start",
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
  },

  use: {
    baseURL,
    viewport: { width: 1440, height: 1024 },
    deviceScaleFactor: 1,
    colorScheme: "light",
    locale: "en-US",
    reducedMotion: "reduce",
    timezoneId: "UTC",
    trace: "on-first-retry",
    ...(resolvedStorageState ? { storageState: resolvedStorageState } : {}),
  },

  expect: {
    toHaveScreenshot: {
      threshold: 0.2,
      maxDiffPixels: 50,
      stylePath: path.join(__dirname, "tests", "visual", "screenshot.css"),
    },
  },

  reporter: [["list"], ["html"]],
});