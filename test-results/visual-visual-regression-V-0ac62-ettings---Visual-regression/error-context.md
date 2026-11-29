# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual\visual-regression.spec.ts >> Visual Regression Testing >> 08-settings - Visual regression
- Location: tests\visual\visual-regression.spec.ts:200:9

# Error details

```
Error: A snapshot doesn't exist at F:\uni1year4\kiểm thử\Nhom21_KTPM_Outline_Playwright\tests\visual\visual-regression.spec.ts-snapshots\08-settings-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - link "Skip navigation" [ref=e5] [cursor=pointer]:
      - /url: "#skip-nav"
    - generic [ref=e6]:
      - generic [ref=e7]:
        - button "Back to App" [ref=e9] [cursor=pointer]
        - generic [ref=e15]:
          - generic [ref=e16]:
            - heading [level=3] [ref=e17]:
              - button "Account" [disabled] [ref=e18]
            - link "Profile" [ref=e19] [cursor=pointer]:
              - /url: /settings
            - link "Preferences" [ref=e25] [cursor=pointer]:
              - /url: /settings/preferences
            - link "Notifications" [ref=e31] [cursor=pointer]:
              - /url: /settings/notifications
            - link "Passkeys" [ref=e37] [cursor=pointer]:
              - /url: /settings/passkeys
            - link "API & Access" [ref=e43] [cursor=pointer]:
              - /url: /settings/api-and-access
          - generic [ref=e49]:
            - heading [level=3] [ref=e50]:
              - button "Workspace" [disabled] [ref=e51]
            - link "Details" [ref=e52] [cursor=pointer]:
              - /url: /settings/details
            - link "Authentication" [ref=e58] [cursor=pointer]:
              - /url: /settings/authentication
            - link "Security" [ref=e64] [cursor=pointer]:
              - /url: /settings/security
            - link "AI" [ref=e70] [cursor=pointer]:
              - /url: /settings/features
            - link "Users" [ref=e78] [cursor=pointer]:
              - /url: /settings/users
            - link "Groups" [ref=e84] [cursor=pointer]:
              - /url: /settings/groups
            - link "Templates" [ref=e90] [cursor=pointer]:
              - /url: /settings/templates
            - link "Emojis" [ref=e98] [cursor=pointer]:
              - /url: /settings/emojis
            - link "Applications" [ref=e104] [cursor=pointer]:
              - /url: /settings/applications
            - link "Shared Links" [ref=e112] [cursor=pointer]:
              - /url: /settings/shares
            - link "Webhooks" [ref=e118] [cursor=pointer]:
              - /url: /settings/webhooks
            - link "Import" [ref=e124] [cursor=pointer]:
              - /url: /settings/import
            - link "Export" [ref=e130] [cursor=pointer]:
              - /url: /settings/export
          - generic [ref=e136]:
            - heading [level=3] [ref=e137]:
              - button "Integrations" [disabled] [ref=e138]
            - link "Embeds" [ref=e139] [cursor=pointer]:
              - /url: /settings/integrations/embeds
            - link "Install…" [ref=e145] [cursor=pointer]:
              - /url: /settings/integrations
          - generic [ref=e151]:
            - heading [level=3] [ref=e152]:
              - button "Installation" [disabled] [ref=e153]
            - link [ref=e154] [cursor=pointer]:
              - /url: https://github.com/outline/outline/releases
              - generic [ref=e155]: v1.10.13 versions behind
        - generic [ref=e157]:
          - button "Account" [ref=e158] [cursor=pointer]:
            - generic [ref=e159]:
              - generic "Avatar of VRT Test Admin" [ref=e161]: V
              - generic [ref=e162]: VRT Test Admin
          - button "Notifications" [ref=e166] [cursor=pointer]
      - main [ref=e172]:
        - generic [ref=e173]:
          - generic [ref=e174]:
            - button
          - generic [ref=e176]:
            - heading "Profile" [level=1] [ref=e177]
            - paragraph [ref=e178]: Manage how you appear to other members of the workspace.
            - generic [ref=e179]:
              - generic [ref=e180]:
                - generic [ref=e181]:
                  - heading "Photo" [level=3] [ref=e182]
                  - paragraph [ref=e183]: Choose a photo or image to represent yourself.
                - button "Profile picture" [ref=e187]:
                  - generic "Profile picture" [ref=e189]: V
                  - generic [ref=e190] [cursor=pointer]
              - generic [ref=e193]:
                - generic [ref=e194]:
                  - heading "Name" [level=3] [ref=e195]
                  - paragraph [ref=e196]: This could be your real name, or a nickname — however you’d like people to refer to you.
                - textbox "Name" [ref=e200]: VRT Test Admin
              - generic [ref=e201]:
                - heading "Email address" [level=3] [ref=e203]
                - textbox [ref=e207]: vrt-admin@example.test
              - button "Save" [ref=e208] [cursor=pointer]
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
      |       ^ Error: A snapshot doesn't exist at F:\uni1year4\kiểm thử\Nhom21_KTPM_Outline_Playwright\tests\visual\visual-regression.spec.ts-snapshots\08-settings-win32.png, writing actual.
  203 |     });
  204 |   }
  205 | });
  206 | 
```