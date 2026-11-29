# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual\visual-regression.spec.ts >> Visual Regression Testing >> 01-login - Sign-in screen
- Location: tests\visual\visual-regression.spec.ts:178:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'No sign-in provider configured', exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'No sign-in provider configured', exact: true }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'No sign-in provider configured', exact: true })

```

```yaml
- img
- heading "Log in to VRT Test Team" [level=2]
- button "Continue with Slack":
  - img
  - text: Continue with Slack
- button "Continue with OpenID Connect":
  - img
  - text: Continue with OpenID Connect
- button "Continue with Google":
  - img
  - text: Continue with Google
- button "Continue with Email":
  - img
  - text: Continue with Email
- region "Notifications alt+T"
```

# Test source

```ts
  59  |   },
  60  |   {
  61  |     name: "05-document-detail",
  62  |     path: documentPath,
  63  |     ready: (page) => page.getByRole("button", { name: /^Share/ }),
  64  |     requiresAuth: true,
  65  |   },
  66  |   {
  67  |     name: "06-search-results",
  68  |     path: () => "/search?q=VRT",
  69  |     ready: (page) => page.getByLabel("Search Results"),
  70  |     requiresAuth: true,
  71  |   },
  72  |   {
  73  |     name: "07-share-permission",
  74  |     path: documentPath,
  75  |     ready: (page) => page.getByRole("button", { name: /^Share/ }),
  76  |     beforeScreenshot: async (page) => {
  77  |       await page.getByRole("button", { name: /^Share/ }).click();
  78  |       await expect(page.getByRole("dialog", { name: "Share" })).toBeVisible();
  79  |     },
  80  |     requiresAuth: true,
  81  |   },
  82  |   {
  83  |     name: "08-settings",
  84  |     path: () => "/settings",
  85  |     ready: (page) =>
  86  |       page.getByRole("heading", { name: "Profile", exact: true }),
  87  |     requiresAuth: true,
  88  |   },
  89  |   {
  90  |     name: "09-collection",
  91  |     path: () => `/collection/${requiredEnv("VRT_COLLECTION_SLUG")}`,
  92  |     ready: (page) =>
  93  |       page.getByRole("heading", {
  94  |         name: requiredEnv("VRT_COLLECTION_TITLE"),
  95  |         exact: true,
  96  |       }),
  97  |     requiresAuth: true,
  98  |   },
  99  |   {
  100 |     name: "10-document-history",
  101 |     path: () => `${documentPath()}/history`,
  102 |     ready: (page) =>
  103 |       page.getByRole("complementary", { name: "Aside" }).getByText("History", {
  104 |         exact: true,
  105 |       }),
  106 |     requiresAuth: true,
  107 |   },
  108 | ];
  109 | 
  110 | async function openStableScreen(page: Page, screen: ScreenCase): Promise<void> {
  111 |   if (screen.requiresAuth && !process.env.PLAYWRIGHT_STORAGE_STATE) {
  112 |     throw new Error(
  113 |       `${screen.name} requires PLAYWRIGHT_STORAGE_STATE with a valid authenticated session.`
  114 |     );
  115 |   }
  116 | 
  117 |   await page.clock.install({ time: new Date("2027-01-01T00:00:00.000Z") });
  118 | 
  119 |   const path = screen.path();
  120 |   const ready = screen.ready(page);
  121 |   const failures: string[] = [];
  122 |   const baseOrigin = new URL(
  123 |     process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000"
  124 |   ).origin;
  125 | 
  126 |   page.on("pageerror", (error) => {
  127 |     failures.push(`Uncaught browser error: ${error.message}`);
  128 |   });
  129 |   page.on("response", (response) => {
  130 |     const responseUrl = new URL(response.url());
  131 |     const expectedUnauthenticatedResponse =
  132 |       !screen.requiresAuth &&
  133 |       response.status() === 401 &&
  134 |       responseUrl.pathname === "/api/auth.info";
  135 | 
  136 |     if (
  137 |       response.status() >= 400 &&
  138 |       responseUrl.origin === baseOrigin &&
  139 |       !expectedUnauthenticatedResponse
  140 |     ) {
  141 |       failures.push(`HTTP ${response.status()}: ${response.url()}`);
  142 |     }
  143 |   });
  144 | 
  145 |   const response = await page.goto(path, { waitUntil: "domcontentloaded" });
  146 | 
  147 |   if (!response) {
  148 |     throw new Error(`Navigation to ${path} did not return an HTTP response.`);
  149 |   }
  150 | 
  151 |   expect(
  152 |     response.status(),
  153 |     `Navigation to ${path} returned an error`
  154 |   ).toBeLessThan(400);
  155 |   expect(
  156 |     new URL(page.url()).pathname,
  157 |     `Unexpected redirect while opening ${path}`
  158 |   ).toBe(new URL(path, page.url()).pathname);
> 159 |   await expect(ready).toBeVisible();
      |                       ^ Error: expect(locator).toBeVisible() failed
  160 | 
  161 |   if (screen.beforeScreenshot) {
  162 |     await screen.beforeScreenshot(page);
  163 |   }
  164 | 
  165 |   await page.evaluate(async () => {
  166 |     await document.fonts.ready;
  167 |   });
  168 |   await page.mouse.move(-1, -1);
  169 | 
  170 |   await expect(
  171 |     page.locator('[data-sonner-toast][data-type="error"]')
  172 |   ).toHaveCount(0);
  173 |   await expect(page.getByRole("alert")).toHaveCount(0);
  174 |   expect(failures, failures.join("\n")).toEqual([]);
  175 | }
  176 | 
  177 | test.describe("Visual Regression Testing", () => {
  178 |   test("01-login - Sign-in screen", async ({ browser }) => {
  179 |     const context = await browser.newContext({
  180 |       baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000",
  181 |       viewport: { width: 1440, height: 1024 },
  182 |       deviceScaleFactor: 1,
  183 |       colorScheme: "light",
  184 |       locale: "en-US",
  185 |       reducedMotion: "reduce",
  186 |       timezoneId: "UTC",
  187 |       storageState: { cookies: [], origins: [] },
  188 |     });
  189 | 
  190 |     try {
  191 |       const page = await context.newPage();
  192 |       await openStableScreen(page, loginScreen);
  193 |       await expect(page).toHaveScreenshot(`${loginScreen.name}.png`);
  194 |     } finally {
  195 |       await context.close();
  196 |     }
  197 |   });
  198 | 
  199 |   for (const screen of authenticatedScreens) {
  200 |     test(`${screen.name} - Visual regression`, async ({ page }) => {
  201 |       await openStableScreen(page, screen);
  202 |       await expect(page).toHaveScreenshot(`${screen.name}.png`);
  203 |     });
  204 |   }
  205 | });
  206 | 
```