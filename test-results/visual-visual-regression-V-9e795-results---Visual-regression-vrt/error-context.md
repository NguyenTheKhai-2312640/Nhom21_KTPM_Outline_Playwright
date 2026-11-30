# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual\visual-regression.spec.ts >> Visual Regression Testing >> authenticated screens >> 06-search-results - Visual regression
- Location: tests\visual\visual-regression.spec.ts:255:11

# Error details

```
Error: HTTP 401: http://127.0.0.1:3000/api/auth.info
console.error: Failed to load resource: the server responded with a status of 401 (Unauthorized)
pageerror: AuthorizationError: b


expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 6

- Array []
+ Array [
+   "HTTP 401: http://127.0.0.1:3000/api/auth.info",
+   "console.error: Failed to load resource: the server responded with a status of 401 (Unauthorized)",
+   "pageerror: AuthorizationError: b
+ ",
+ ]
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic:
    - region "Notifications alt+T"
```

# Test source

```ts
  121 | // visual-regression.spec.ts
  122 | const BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
  123 | 
  124 | function absUrl(route: string) {
  125 |   return new URL(route, BASE_URL).toString();
  126 | }
  127 | 
  128 | async function openStableScreen(page: Page, screen: ScreenCase): Promise<void> {
  129 |   if (screen.requiresAuth && !process.env.PLAYWRIGHT_STORAGE_STATE) {
  130 |     throw new Error(
  131 |       `${screen.name} requires PLAYWRIGHT_STORAGE_STATE with a valid authenticated session.`
  132 |     );
  133 |   }
  134 | 
  135 |   await page.clock.install({ time: new Date("2027-01-01T00:00:00.000Z") });
  136 | 
  137 |   const path = screen.path();
  138 |   const ready = screen.ready(page);
  139 |   const failures: string[] = [];
  140 |   const baseOrigin = new URL(BASE_URL).origin;
  141 | 
  142 |   page.on("pageerror", (error) => {
  143 |     // Ignore expected auth bootstrap errors on the login screen.
  144 |     if (
  145 |       !screen.requiresAuth &&
  146 |       (error.name === "AuthorizationError" || error.message.includes("AuthorizationError"))
  147 |     ) {
  148 |       return;
  149 |     }
  150 | 
  151 |     failures.push(`pageerror: ${error.name}: ${error.message}\n${error.stack ?? "(no stack)"}`);
  152 |   });
  153 | 
  154 |   page.on("console", (msg) => {
  155 |     if (
  156 |       msg.type() === "error" &&
  157 |       !screen.requiresAuth &&
  158 |       msg.text().includes("401 (Unauthorized)")
  159 |     ) {
  160 |       return;
  161 |     }
  162 | 
  163 |     if (msg.type() === "error") {
  164 |       failures.push(`console.error: ${msg.text()}`);
  165 |     }
  166 |   });
  167 | 
  168 |   page.on("requestfailed", (request) => {
  169 |     const failure = request.failure();
  170 |     failures.push(
  171 |       `requestfailed: ${request.method()} ${request.url()}${failure ? ` -> ${failure.errorText}` : ""}`
  172 |     );
  173 |   });
  174 | 
  175 |   page.on("response", (response) => {
  176 |     const responseUrl = new URL(response.url());
  177 |     // Ignore the expected 401 on the public login screen.
  178 |     if (
  179 |       !screen.requiresAuth &&
  180 |       response.status() === 401 &&
  181 |       responseUrl.pathname === "/api/auth.info"
  182 |     ) {
  183 |       return;
  184 |     }
  185 | 
  186 |     if (
  187 |       response.status() >= 400 &&
  188 |       responseUrl.origin === baseOrigin
  189 |     ) {
  190 |       failures.push(`HTTP ${response.status()}: ${response.url()}`);
  191 |     }
  192 |   });
  193 | 
  194 |   const response = await page.goto(absUrl(path), { waitUntil: "domcontentloaded" });
  195 | 
  196 |   if (!response) {
  197 |     throw new Error(`Navigation to ${path} did not return an HTTP response.`);
  198 |   }
  199 | 
  200 |   expect(response.status(), `Navigation to ${path} returned an error`).toBeLessThan(400);
  201 |   expect(new URL(page.url()).pathname, `Unexpected redirect while opening ${path}`).toBe(
  202 |     new URL(path, BASE_URL).pathname
  203 |   );
  204 | 
  205 |   //await expect(ready).toBeVisible();
  206 | 
  207 |   if (screen.beforeScreenshot) {
  208 |     await screen.beforeScreenshot(page);
  209 |   }
  210 | 
  211 |   await page.evaluate(async () => {
  212 |     await document.fonts.ready;
  213 |   });
  214 | 
  215 |   await page.mouse.move(-1, -1);
  216 | 
  217 |   await expect(
  218 |     page.locator('[data-sonner-toast][data-type="error"]')
  219 |   ).toHaveCount(0);
  220 |   await expect(page.getByRole("alert")).toHaveCount(0);
> 221 |   expect(failures, failures.join("\n")).toEqual([]);
      |                                         ^ Error: HTTP 401: http://127.0.0.1:3000/api/auth.info
  222 | }
  223 | 
  224 | test.describe("Visual Regression Testing", () => {
  225 |   test("01-login - Sign-in screen", async ({ browser }) => {
  226 |     const context = await browser.newContext({
  227 |       baseURL: BASE_URL,
  228 |       viewport: { width: 1440, height: 1024 },
  229 |       deviceScaleFactor: 1,
  230 |       colorScheme: "light",
  231 |       locale: "en-US",
  232 |       reducedMotion: "reduce",
  233 |       timezoneId: "UTC",
  234 |       storageState: { cookies: [], origins: [] },
  235 |     });
  236 | 
  237 |     try {
  238 |       const page = await context.newPage();
  239 |       await openStableScreen(page, loginScreen);
  240 |       await expect(page).toHaveScreenshot(`${loginScreen.name}.png`);
  241 |     } finally {
  242 |       await context.close();
  243 |     }
  244 |   })
  245 | 
  246 |   const authState = process.env.PLAYWRIGHT_STORAGE_STATE;
  247 |   if (!authState) {
  248 |     test.skip(true, "Authenticated screens require PLAYWRIGHT_STORAGE_STATE");
  249 |   }
  250 | 
  251 |   test.describe("authenticated screens", () => {
  252 |     test.use({ storageState: authState! });
  253 | 
  254 |     for (const screen of authenticatedScreens) {
  255 |       test(`${screen.name} - Visual regression`, async ({ page }) => {
  256 |         await openStableScreen(page, screen);
  257 |         await expect(page).toHaveScreenshot(`${screen.name}.png`);
  258 |       });
  259 |     }
  260 |   });
  261 | })
```