import { expect, test, type Locator, type Page } from "@playwright/test";

interface ScreenCase {
  name: string;
  path: () => string;
  ready: (page: Page) => Locator;
  requiresAuth?: boolean;
  beforeScreenshot?: (page: Page) => Promise<void>;
}

function requiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing ${name}. Configure the VRT test data before running this scenario.`
    );
  }

  return value;
}

const documentPath = () => `/doc/${requiredEnv("VRT_DOCUMENT_SLUG")}`;

const loginScreen: ScreenCase = {
  name: "01-login",
  path: () => "/",
  ready: (page) =>
    page.getByRole("button", { name: /sign in|continue/i }).first(),
};

const authenticatedScreens: ScreenCase[] = [
  {
    name: "02-home",
    path: () => "/home",
    ready: (page) => page.getByRole("heading", { name: "Home", exact: true }),
    beforeScreenshot: async (page) => {
      await page.goto(documentPath(), { waitUntil: "domcontentloaded" });
      await expect(page.getByRole("button", { name: /^Share/ })).toBeVisible();
      await page.goto("/home", { waitUntil: "domcontentloaded" });
      await expect(
        page.locator(`a[href="${documentPath()}"]`)
      ).toBeVisible();
    },
    requiresAuth: true,
  },
  {
    name: "03-document-list",
    path: () => "/home/created",
    ready: (page) =>
      page.getByRole("link", { name: "Created by me", exact: true }),
    beforeScreenshot: async (page) => {
      await expect(
        page.getByRole("link", { name: "Created by me", exact: true })
      ).toHaveAttribute("aria-current", "page");
    },
    requiresAuth: true,
  },
  {
    name: "04-document-editor",
    path: () => `${documentPath()}/edit`,
    ready: (page) => page.getByRole("textbox", { name: "Document title" }),
    requiresAuth: true,
  },
  {
    name: "05-document-detail",
    path: documentPath,
    ready: (page) => page.getByRole("button", { name: /^Share/ }),
    requiresAuth: true,
  },
  {
    name: "06-search-results",
    path: () => "/search?q=VRT",
    ready: (page) => page.getByLabel("Search Results"),
    requiresAuth: true,
  },
  {
    name: "07-share-permission",
    path: documentPath,
    ready: (page) => page.getByRole("button", { name: /^Share/ }),
    beforeScreenshot: async (page) => {
      await page.getByRole("button", { name: /^Share/ }).click();
      await expect(page.getByRole("dialog", { name: "Share" })).toBeVisible();
    },
    requiresAuth: true,
  },
  {
    name: "08-settings",
    path: () => "/settings",
    ready: (page) =>
      page.getByRole("heading", { name: "Profile", exact: true }),
    requiresAuth: true,
  },
  {
    name: "09-collection",
    path: () => `/collection/${requiredEnv("VRT_COLLECTION_SLUG")}`,
    ready: (page) =>
      page.getByRole("heading", {
        name: requiredEnv("VRT_COLLECTION_TITLE"),
        exact: true,
      }),
    requiresAuth: true,
  },
  {
    name: "10-document-history",
    path: () => `${documentPath()}/history`,
    ready: (page) =>
      page.getByRole("complementary", { name: "Aside" }).getByText("History", {
        exact: true,
      }),
    requiresAuth: true,
  },
];

async function openStableScreen(page: Page, screen: ScreenCase): Promise<void> {
  if (screen.requiresAuth && !process.env.PLAYWRIGHT_STORAGE_STATE) {
    throw new Error(
      `${screen.name} requires PLAYWRIGHT_STORAGE_STATE with a valid authenticated session.`
    );
  }

  await page.clock.install({ time: new Date("2027-01-01T00:00:00.000Z") });

  const path = screen.path();
  const ready = screen.ready(page);
  const failures: string[] = [];
  const baseOrigin = new URL(
    process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000"
  ).origin;

  page.on("pageerror", (error) => {
    failures.push(`Uncaught browser error: ${error.message}`);
  });
  page.on("response", (response) => {
    const responseUrl = new URL(response.url());
    const expectedUnauthenticatedResponse =
      !screen.requiresAuth &&
      response.status() === 401 &&
      responseUrl.pathname === "/api/auth.info";

    if (
      response.status() >= 400 &&
      responseUrl.origin === baseOrigin &&
      !expectedUnauthenticatedResponse
    ) {
      failures.push(`HTTP ${response.status()}: ${response.url()}`);
    }
  });

  const response = await page.goto(path, { waitUntil: "domcontentloaded" });

  if (!response) {
    throw new Error(`Navigation to ${path} did not return an HTTP response.`);
  }

  expect(
    response.status(),
    `Navigation to ${path} returned an error`
  ).toBeLessThan(400);
  expect(
    new URL(page.url()).pathname,
    `Unexpected redirect while opening ${path}`
  ).toBe(new URL(path, page.url()).pathname);
  await expect(ready).toBeVisible();

  if (screen.beforeScreenshot) {
    await screen.beforeScreenshot(page);
  }

  await page.evaluate(async () => {
    await document.fonts.ready;
  });
  await page.mouse.move(-1, -1);

  await expect(
    page.locator('[data-sonner-toast][data-type="error"]')
  ).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveCount(0);
  expect(failures, failures.join("\n")).toEqual([]);
}

test.describe("Visual Regression Testing", () => {
  test("01-login - Sign-in screen", async ({ browser }) => {
    const context = await browser.newContext({
      baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
      viewport: { width: 1440, height: 1024 },
      deviceScaleFactor: 1,
      colorScheme: "light",
      locale: "en-US",
      reducedMotion: "reduce",
      timezoneId: "UTC",
      storageState: { cookies: [], origins: [] },
    });

    try {
      const page = await context.newPage();
      await openStableScreen(page, loginScreen);
      await expect(page).toHaveScreenshot(`${loginScreen.name}.png`);
    } finally {
      await context.close();
    }
  });

  for (const screen of authenticatedScreens) {
    test(`${screen.name} - Visual regression`, async ({ page }) => {
      await openStableScreen(page, screen);
      await expect(page).toHaveScreenshot(`${screen.name}.png`);
    });
  }
});
