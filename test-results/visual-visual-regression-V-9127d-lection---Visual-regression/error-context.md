# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual\visual-regression.spec.ts >> Visual Regression Testing >> 09-collection - Visual regression
- Location: tests\visual\visual-regression.spec.ts:200:9

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  308 pixels (ratio 0.01 of all image pixels) are different.

  Snapshot: 09-collection.png

Call log:
  - Expect "toHaveScreenshot(09-collection.png)" with timeout 5000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 308 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 308 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - link "Skip navigation" [ref=e5] [cursor=pointer]:
      - /url: "#skip-nav"
    - generic [ref=e6]:
      - generic [ref=e7]:
        - generic [ref=e8]:
          - button "Account" [ref=e9] [cursor=pointer]:
            - generic [ref=e10]:
              - generic "Logo" [ref=e12]: V
              - generic [ref=e13]: VRT Test Team
          - button "Collapse sidebar" [ref=e15] [cursor=pointer]
        - generic [ref=e21]:
          - link "Home" [ref=e22] [cursor=pointer]:
            - /url: /home
          - link "Search" [ref=e28] [cursor=pointer]:
            - /url: /search
          - link "Drafts 1" [ref=e35] [cursor=pointer]:
            - /url: /drafts
            - generic [ref=e42]:
              - text: Drafts
              - generic [ref=e43]: "1"
        - generic [ref=e44]:
          - generic [ref=e47]:
            - heading [level=3] [ref=e48]:
              - button "Collections" [ref=e49] [cursor=pointer]
            - generic [ref=e52]:
              - generic "Collections" [ref=e53]:
                - generic [ref=e54]:
                  - link "Collapse VRT Test Collection" [ref=e56] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R
                    - generic [ref=e57]:
                      - button "Collapse" [expanded] [ref=e58]
                      - generic [ref=e64]: VRT Test Collection
                  - button "Empty" [ref=e66] [cursor=pointer]
              - button "New collection" [ref=e70] [cursor=pointer]
          - link "Archive" [ref=e79] [cursor=pointer]:
            - /url: /archive
          - generic [ref=e85]:
            - link "Trash" [ref=e87] [cursor=pointer]:
              - /url: /trash
            - link "Import docs" [ref=e93] [cursor=pointer]:
              - /url: /settings/import
            - button "Invite people…" [ref=e99] [cursor=pointer]
        - generic [ref=e105]:
          - button "Account" [ref=e106] [cursor=pointer]:
            - generic [ref=e107]:
              - generic "Avatar of VRT Test Admin" [ref=e109]: V
              - generic [ref=e110]: VRT Test Admin
          - button "Notifications" [ref=e114] [cursor=pointer]
      - main [ref=e120]:
        - generic [ref=e121]:
          - generic [ref=e122]:
            - button
            - generic [ref=e125]:
              - generic [ref=e126]: Search in collection
              - generic [ref=e128]:
                - searchbox "Search in collection Ctrl+K" [ref=e132]
                - generic: Ctrl+K
            - generic [ref=e133]:
              - button "V" [ref=e134] [cursor=pointer]
              - button "Share" [ref=e142] [cursor=pointer]
              - link "New doc" [ref=e148] [cursor=pointer]:
                - /url: /collection/68871571-578d-48d7-9290-d03147bb48eb/new
              - button "Collection options" [ref=e154] [cursor=pointer]
          - button "Show menu VRT Test Collection Private •0 documents Documents Drop documents to import" [ref=e158]:
            - generic [ref=e160]:
              - heading [level=1] [ref=e161]:
                - button "Show menu" [ref=e163] [cursor=pointer]
                - textbox [ref=e167]
              - generic [ref=e168]:
                - generic [ref=e169]: Private
                - generic [ref=e172]:
                  - generic [ref=e173]: •
                  - text: 0 documents
              - status [ref=e174]
              - generic [ref=e175]:
                - navigation [ref=e177]:
                  - link "Overview" [ref=e178] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R/overview
                  - link "Documents" [ref=e179] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R/recent
                  - link "Popular" [ref=e181] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R/popular
                  - link "Recently updated" [ref=e182] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R/updated
                  - link "Recently published" [ref=e183] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R/published
                  - link "Least recently updated" [ref=e184] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R/old
                  - link "A–Z" [ref=e185] [cursor=pointer]:
                    - /url: /collection/vrt-test-collection-W2VHdYfi6R/alphabetical
                - generic "Documents" [ref=e186]:
                  - link "Select VRT Test Document Draft Star You created about 1 month ago" [ref=e187] [cursor=pointer]:
                    - /url: /doc/vrt-test-document-hZd8PalR1K
                    - generic [ref=e188]:
                      - checkbox "Select" [ref=e190]
                      - generic [ref=e194]:
                        - generic [ref=e195]:
                          - generic [ref=e196]: VRT Test Document
                          - generic [ref=e197]: Draft
                          - button "Star" [ref=e198]
                        - generic [ref=e202]:
                          - text: You created
                          - time [ref=e204]: about 1 month ago
            - text: Drop documents to import
    - generic [aria-hidden]:
      - generic:
        - generic: 0 selected
        - button
  - region "Notifications alt+T"
```

# Test source

```ts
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
  159 |   await expect(ready).toBeVisible();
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
> 202 |       await expect(page).toHaveScreenshot(`${screen.name}.png`);
      |                          ^ Error: expect(page).toHaveScreenshot(expected) failed
  203 |     });
  204 |   }
  205 | });
  206 | 
```