import { test } from "@playwright/test";

test("Test", async ({ page }) => {
  await page.goto("http://localhost/opencart/opencartadmin/");
  await page.locator("#input-username").fill("admin");
  await page.locator("#input-password").fill("admin");
  await page.getByRole("button", { name: "Login" }).click();
  await page.locator("#menu-customer").click();
  await page.locator("#collapse-6 a", { hasText: "Customers" }).click();
  await page.locator("#input-email").fill("abc@xyz.com");
  await page.getByRole("button", { name: "Filter" }).click();

  const customersTable = page.locator("#form-customer table");
  const row = customersTable
    .locator("tbody tr", { hasText: "abc@xyz.com" })
    .first();
  await row.getByRole("link", { name: "Edit" }).click();
  const editHeading = await page
    .getByText("Edit Customer", { exact: true })
    .textContent();
  console.log(editHeading);

  await page.waitForTimeout(5000);
});
