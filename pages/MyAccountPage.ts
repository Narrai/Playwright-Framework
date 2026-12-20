import { Page, Locator } from "@playwright/test";

export class MyAccountPage {
  private readonly page: Page;

  // Locators
  private readonly myAccountHeading: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.myAccountHeading = page.getByRole("heading", { name: "My Account" });
    this.logoutLink = page.getByRole("link", { name: "Logout" });
  }

  /**
   * Checks if the My Account page is displayed
   * @returns Promise<boolean> - true if the heading is visible
   */
  async isMyAccountPageExists(): Promise<boolean> {
    try {
      return await this.myAccountHeading.isVisible();
    } catch (error) {
      console.log(`Error checking My Account page: ${error}`);
      return false;
    }
  }

  /**
   * Clicks the Logout link
   */
  async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }

  /**
   * Checks if authenticated account options are visible
   * @returns Promise<boolean> - true if the Logout link is visible
   */
  async isAuthenticated(): Promise<boolean> {
    try {
      return await this.logoutLink.isVisible();
    } catch (error) {
      console.log(`Error checking authentication: ${error}`);
      return false;
    }
  }
}
