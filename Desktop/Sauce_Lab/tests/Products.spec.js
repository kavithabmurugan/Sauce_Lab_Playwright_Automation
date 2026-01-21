import { test, expect } from '@playwright/test';
import { config } from "../Config/config.js";
import "../Helpers/hooks.js"; // Import hooks to set up page objects
import { page, pageObjects } from "../Helpers/hooks.js";

test("verify the product names in products page", async () => {
    await pageObjects.login.loginHappyFlow();
   const productName= await pageObjects.products.verify_product_name();
    await expect(productName).toEqual(["Sauce Labs Backpack","Sauce Labs Bike Light","Sauce Labs Bolt T-Shirt","Sauce Labs Fleece Jacket","Sauce Labs Onesie","Test.allTheThings() T-Shirt (Red)"])
   
});
test("verify adding multiple products to cart", async () => {
    await pageObjects.login.loginHappyFlow();
    await pageObjects.products.add_multiple_products_to_cart();
    await page.waitForTimeout(5000);
   
});

