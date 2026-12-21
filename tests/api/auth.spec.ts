import { Routes } from "../../api/endpoints/route";
import { test, expect } from "@playwright/test";
import { RandomDataUtil } from "../../utils/dataGenerator";
import dotenv from "dotenv";

dotenv.config({ override: true });

test.describe("Authentication API Tests", () => {
  /**
   * Configuration
   */
  const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  const VALID_USERNAME = process.env.USERNAME || "mor_2314";
  const VALID_PASSWORD = process.env.PASSWORD || "83r5^_";

  /**
   * POST - Successful Login
   */
  test(
    "POST - Successful Login",
    { tag: ["@master", "@sanity, @api"] },
    async ({ request }) => {
      const res = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
        data: {
          username: VALID_USERNAME,
          password: VALID_PASSWORD,
        },
      });

      expect(res.status()).toBe(201);
      const resBody = await res.json();
      expect(resBody).toHaveProperty("token");
      expect(typeof resBody.token).toBe("string");
      expect(resBody.token.length).toBeGreaterThan(0);
      console.log(resBody.token);
    },
  );

  /**
   * POST - Invalid Login
   */

  test("POST - Invalid Login @master @api", async ({ request }) => {
    const invalidCredentials = RandomDataUtil.generateInvalidLoginPayload();
    const res = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
      data: invalidCredentials,
    });
    expect(res.status()).toBe(401);
    const resBody = await res.text();
    expect(resBody).toContain("username or password is incorrect");
  });
});
