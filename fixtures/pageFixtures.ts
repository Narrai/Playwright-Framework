import { test as base } from "@playwright/test";
import dotenv from "dotenv";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { LogoutPage } from "../pages/LogoutPage";
import { RegisterPage } from "../pages/RegisterPage";
import { SuccessPage } from "../pages/SuccessPage";
import { AdminLoginPage } from "../pages/AdminLoginPage";
import { AdminCustomersPage } from "../pages/AdminCustomersPage";
import { AdminCustomerEditPage } from "../pages/AdminCustomerEditPage";
import { MyAccountPage } from "../pages/MyAccountPage";
import { CartPage } from "../pages/CartPage";
import { ProductPage } from "../pages/ProductPage";
import { SearchResultsPage } from "../pages/SearchResultsPage";

type pageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  logoutPage: LogoutPage;
  registerPage: RegisterPage;
  successPage: SuccessPage;
  adminLoginPage: AdminLoginPage;
  adminCustomersPage: AdminCustomersPage;
  adminCustomerEditPage: AdminCustomerEditPage;
  myAccountPage: MyAccountPage;
  cartPage: CartPage;
  productPage: ProductPage;
  searchResultsPage: SearchResultsPage;
};

dotenv.config();
const APP_URL = process.env.WEB_APP_URL || "http://localhost/opencart/";

export const test = base.extend<pageFixtures>({
  homePage: async ({ page }, use) => {
    await page.goto(APP_URL);
    await use(new HomePage(page));
  },
  myAccountPage: async ({ page }, use) => {
    await use(new MyAccountPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  logoutPage: async ({ page }, use) => {
    await use(new LogoutPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  successPage: async ({ page }, use) => {
    await use(new SuccessPage(page));
  },
  adminLoginPage: async ({ page }, use) => {
    await use(new AdminLoginPage(page));
  },
  adminCustomersPage: async ({ page }, use) => {
    await use(new AdminCustomersPage(page));
  },
  adminCustomerEditPage: async ({ page }, use) => {
    await use(new AdminCustomerEditPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  searchResultsPage: async ({ page }, use) => {
    await use(new SearchResultsPage(page));
  },
});

export { expect } from "@playwright/test";
