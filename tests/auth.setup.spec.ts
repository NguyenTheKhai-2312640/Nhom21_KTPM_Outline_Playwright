// tests/auth.setup.spec.ts
import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

test("save auth state", async ({ page }) => {
    const authFile = path.resolve("tests/.auth/user.json");
    fs.mkdirSync(path.dirname(authFile), { recursive: true });

    await page.goto("/");

    // thực hiện login thật ở đây
    await page.context().storageState({ path: authFile });
});