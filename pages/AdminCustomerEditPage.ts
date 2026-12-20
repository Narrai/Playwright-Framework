import { Page, Locator } from "@playwright/test";

export class AdminCustomerEditPage {
  private readonly page: Page;

  // Locators
  private readonly editHeading: Locator;
  private readonly inputFirstName: Locator;
  private readonly inputLastName: Locator;
  private readonly inputEmail: Locator;
  private readonly statusSelect: Locator;

  constructor(page: Page) {
    this.page = page;

    // Locators
    this.editHeading = page.getByText("Edit Customer", { exact: true });
    this.inputFirstName = page.locator("#input-firstname");
    this.inputLastName = page.locator("#input-lastname");
    this.inputEmail = page.locator("#input-email");
    this.statusSelect = page.locator("#input-status");
  }

  /***
   * Checks if the Edit Customer page is displayed
   * @returns Promise<boolean> - true if the heading is displayed
   */
  async isEditCustomerPageExists(): Promise<boolean> {
    try {
      return await this.editHeading.isVisible();
    } catch (err) {
      console.log(`Error checking edit customer page: ${err}`);
      return false;
    }
  }

  /***
   * Gets the first name field value
   * @returns Promise<string> - The first name value
   */
  async getFirstNameValue(): Promise<string> {
    return (await this.inputFirstName.inputValue()) ?? "";
  }

  /***
   * Gets the last name field value
   * @returns Promise<string> - The last name value
   */
  async getLastNameValue(): Promise<string> {
    return (await this.inputLastName.inputValue()) ?? "";
  }

  /**
   * Gets the E-Mail field value
   * @returns Promise<string> - The email value
   */
  async getEmailValue(): Promise<string> {
    return (await this.inputEmail.inputValue()) ?? "";
  }
  /**
   * Gets the selected Status option value
   * @returns Promise<string> - '1' for Enabled, '0' for Disabled
   */
  async getStatusValue(): Promise<string> {
    return (await this.statusSelect.inputValue()) ?? "";
  }
}
