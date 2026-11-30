# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual\visual-regression.spec.ts >> Visual Regression Testing >> authenticated screens >> 10-document-history - Visual regression
- Location: tests\visual\visual-regression.spec.ts:255:11

# Error details

```
Error: Missing VRT_DOCUMENT_SLUG. Configure the VRT test data before running this scenario.
```

# Test source

```ts
  1   | import { expect, test, type Locator, type Page } from "@playwright/test";
  2   | 
  3   | const documentSlug = process.env.VRT_DOCUMENT_SLUG;
  4   | const collectionSlug = process.env.VRT_COLLECTION_SLUG;
  5   | const collectionTitle = process.env.VRT_COLLECTION_TITLE;
  6   | 
  7   | interface ScreenCase {
  8   |   name: string;
  9   |   path: () => string;
  10  |   ready: (page: Page) => Locator;
  11  |   requiresAuth?: boolean;
  12  |   beforeScreenshot?: (page: Page) => Promise<void>;
  13  | }
  14  | 
  15  | function requiredEnv(name: string): string {
  16  |   const value = process.env[name];
  17  | 
  18  |   if (!value) {
> 19  |     throw new Error(
      |           ^ Error: Missing VRT_DOCUMENT_SLUG. Configure the VRT test data before running this scenario.
  20  |       `Missing ${name}. Configure the VRT test data before running this scenario.`
  21  |     );
  22  |   }
  23  | 
  24  |   return value;
  25  | }
  26  | 
  27  | const documentPath = () => `/doc/${requiredEnv("VRT_DOCUMENT_SLUG")}`;
  28  | 
  29  | const loginScreen: ScreenCase = {
  30  |   name: "01-login",
  31  |   path: () => "/",
  32  |   ready: (page) =>
  33  |     // page.getByRole("button", { name: /sign in|continue/i }).first(),
  34  |     page.getByRole("heading", { name: /Log in to Acme, Inc/i }),
  35  | };
  36  | 
  37  | const authenticatedScreens: ScreenCase[] = [
  38  |   {
  39  |     name: "02-home",
  40  |     path: () => "/home",
  41  |     ready: (page) => page.getByRole("heading", { name: "Home", exact: true }),
  42  |     beforeScreenshot: async (page) => {
  43  |       if (!documentSlug) return;
  44  |       await page.goto(documentPath(), { waitUntil: "domcontentloaded" });
  45  |       await expect(page.getByRole("button", { name: /^Share/ })).toBeVisible();
  46  |       await page.goto("/home", { waitUntil: "domcontentloaded" });
  47  |       await expect(
  48  |         page.locator(`a[href="${documentPath()}"]`)
  49  |       ).toBeVisible();
  50  |     },
  51  |     requiresAuth: true,
  52  |   },
  53  |   {
  54  |     name: "03-document-list",
  55  |     path: () => "/home/created",
  56  |     ready: (page) =>
  57  |       page.getByRole("link", { name: "Created by me", exact: true }),
  58  |     beforeScreenshot: async (page) => {
  59  |       await expect(
  60  |         page.getByRole("link", { name: "Created by me", exact: true })
  61  |       ).toHaveAttribute("aria-current", "page");
  62  |     },
  63  |     requiresAuth: true,
  64  |   },
  65  |   {
  66  |     name: "04-document-editor",
  67  |     path: () => `${documentPath()}/edit`,
  68  |     ready: (page) => page.getByRole("textbox", { name: "Document title" }),
  69  |     requiresAuth: true,
  70  |   },
  71  |   {
  72  |     name: "05-document-detail",
  73  |     path: documentPath,
  74  |     ready: (page) => page.getByRole("button", { name: /^Share/ }),
  75  |     requiresAuth: true,
  76  |   },
  77  |   {
  78  |     name: "06-search-results",
  79  |     path: () => "/search?q=VRT",
  80  |     ready: (page) => page.getByLabel("Search Results"),
  81  |     requiresAuth: true,
  82  |   },
  83  |   {
  84  |     name: "07-share-permission",
  85  |     path: documentPath,
  86  |     ready: (page) => page.getByRole("button", { name: /^Share/ }),
  87  |     beforeScreenshot: async (page) => {
  88  |       await page.getByRole("button", { name: /^Share/ }).click();
  89  |       await expect(page.getByRole("dialog", { name: "Share" })).toBeVisible();
  90  |     },
  91  |     requiresAuth: true,
  92  |   },
  93  |   {
  94  |     name: "08-settings",
  95  |     path: () => "/settings",
  96  |     ready: (page) =>
  97  |       page.getByRole("heading", { name: "Profile", exact: true }),
  98  |     requiresAuth: true,
  99  |   },
  100 |   {
  101 |     name: "09-collection",
  102 |     path: () => `/collection/${requiredEnv("VRT_COLLECTION_SLUG")}`,
  103 |     ready: (page) =>
  104 |       page.getByRole("heading", {
  105 |         name: requiredEnv("VRT_COLLECTION_TITLE"),
  106 |         exact: true,
  107 |       }),
  108 |     requiresAuth: true,
  109 |   },
  110 |   {
  111 |     name: "10-document-history",
  112 |     path: () => `${documentPath()}/history`,
  113 |     ready: (page) =>
  114 |       page.getByRole("complementary", { name: "Aside" }).getByText("History", {
  115 |         exact: true,
  116 |       }),
  117 |     requiresAuth: true,
  118 |   },
  119 | ];
```