import { expect, test } from "@playwright/test";

test("MAX browser login opens the bot configured by the server", async ({ page }) => {
  await page.route("**/max-web-app.js", (route) => route.fulfill({ contentType: "application/javascript", body: "" }));
  await page.route("**/api/auth/status", (route) => route.fulfill({
    json: { maxConfigured: true, maxAppConfigured: true, maxBotUsername: "next_school_bot", testLoginEnabled: false },
  }));
  await page.route("https://max.ru/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>MAX</title>" }));
  await page.goto("/");
  await page.getByRole("button", { name: "Войти через MAX" }).click();
  await expect(page).toHaveURL("https://max.ru/next_school_bot");
});
