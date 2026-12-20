import { test, expect } from "@playwright/test";
import { Routes } from "../../api/endpoints/route";
import { DataProvider } from "../../utils/DataReader";
import Ajv from "ajv";
import dotenv from "dotenv";
import path from "path";

dotenv.config();
const ajv = new Ajv();

test.describe("JSON Schema Validation Tests", () => {
  /**
   * Configuration
   */
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
  const USER_ID = Number(process.env.USER_ID ?? 1);
  const CART_ID = Number(process.env.CART_ID ?? 1);

  /**
   * Product Response Schema
   */
  test("Product Response Schema Validation @api", async ({ request }) => {
    const productResponse = await request.get(
      `${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace("{id}", String(PRODUCT_ID))}`,
    );
    expect(productResponse.status()).toBe(200);
    const productResBody = await productResponse.json();

    const productSchemaPath = path.resolve(
      __dirname,
      "../../api/schemas/product_api_schema.json",
    );

    const productSchema = DataProvider.readJson(productSchemaPath);
    const validate = ajv.compile(productSchema);
    const isValid = validate(productResBody);
    if (!isValid) {
      console.log(
        "Product Schema Validation Erros:",
        JSON.stringify(validate.errors, null, 2),
      );
    }
    expect(isValid).toBeTruthy();
  });

  /**
   * User Response Schema
   */
  test(
    "User Response Schema Validation",
    { tag: ["@api"] },
    async ({ request }) => {
      const userResponse = await request.get(
        `${BASE_URL}${Routes.GET_USER_BY_ID.replace("{id}", String(USER_ID))}`,
      );

      expect(userResponse.status()).toBe(200);
      const userResBody = await userResponse.json();

      const userSchemaPath = path.resolve(
        __dirname,
        "../../api/schemas/user_api_schema.json",
      );

      const userSchema = DataProvider.readJson(userSchemaPath);
      const validate = ajv.compile(userSchema);

      const isValid = validate(userResBody);

      if (!isValid) {
        console.log(
          "User Schema Validation Erros",
          JSON.stringify(validate.errors, null, 2),
        );
      }
      expect(isValid).toBeTruthy();
    },
  );

  // ---------------------------------------------------------
  // Cart Response Schema
  // ---------------------------------------------------------

  test("Cart Response Schema Validation @master @regression @api", async ({
    request,
  }) => {
    const response = await request.get(
      `${BASE_URL}${Routes.GET_CART_BY_ID.replace("{id}", String(CART_ID))}`,
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    const schemaPath = path.resolve(
      __dirname,
      "../../api/schemas/cart_api_schema.json",
    );
    const schema = DataProvider.readJson(schemaPath);

    const validate = ajv.compile(schema);
    const isValid = validate(responseBody);

    if (!isValid) {
      console.log(
        "Cart Schema Validation Errors:",
        JSON.stringify(validate.errors, null, 2),
      );
    }

    expect(isValid).toBeTruthy();
  });
});
