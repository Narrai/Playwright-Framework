import { fakerSK } from "@faker-js/faker";
import { Page, Locator } from "@playwright/test";

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly cartHeading: Locator;
  private readonly cartItems: Locator;
  private readonly productNames: Locator;
  private readonly quantities: Locator;
  private readonly totalPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartHeading = page.getByRole("heading", { name: "Shopping Cart" });
    this.cartItems = page.locator(".table-responsive tbody tr");
    this.productNames = page.locator(
      ".table-responsive tbody tr td:nth-child(2) a",
    );
    this.quantities = page.locator(
      ".table-responsive tbody tr td:nth-child(3)  input[name='quantity']",
    );
    this.totalPrices = page.locator(
      ".table-responsive tbody tr td:nth-child(4)",
    );
  }

  /***
   * Checks if the shopping cart page is displayed
   * @returns Promise<boolean> - true if the heading is visible
   */
  async isCartPageExists(): Promise<boolean> {
    try {
      return await this.cartHeading.isVisible();
    } catch (err) {
      console.log(`Error checking cart page: ${err}`);
      return false;
    }
  }

  /***
   * Checks if a product is present in the cart
   * @params productName - The product name to look for
   * @returns Promise<boolean> - true if the product is in the cart
   */

  async isProductInCart(productName: string): Promise<boolean> {
    try {
      const count = await this.productNames
        .filter({ hasText: productName })
        .count();
      // await this.page.getByText(productName).click();
      // await this.page.locator(`text=${productName}`).click();
      console.log(count);
      return count > 0;
    } catch (err) {
      console.log(`Error checking product in cart: ${err}`);
      return false;
    }
  }

  /***
   * Gets the quantity of a product in the cart
   * @returns Promise<string> - The quantity value
   */
  async getProductQuantity(): Promise<string> {
    const value = await this.quantities.first().getAttribute("value");
    return value ?? "";
  }

  /**
   * Gets the total price text for  a product
   * @returns Pormise<string> - Total price text
   */
  async getProductTotalPrice(): Promise<string> {
    return (await this.totalPrices.first().textContent()) ?? "";
  }

  /**
   * Gets the number of item sin the cart
   * @returns Promise<number> - The item count
   */
  async getCartItemsCount(): Promise<number> {
    return await this.cartItems.count();
  }
}
