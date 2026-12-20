import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/route";
import dotenv from "dotenv";

dotenv.config();

test.describe("Cart API Tests", () => {
  /**
   * Configuration
   */
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const CART_ID = Number(process.env.CART_ID ?? 1);
  const USER_ID = Number(process.env.USER_ID ?? 1);
  const LIMIT = Number(process.env.LIMIT ?? 3);
  const START_DATE = process.env.START_DATE || "2019-12-10";
  const END_DATE = process.env.END_DATE || "2020-10-10";

  /**
   * GET - All Cart
   */

  test("GET - All Carts @master @sanity @api", async ({ request }) => {
    const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);
  });
});
