import { test, expect } from '@playwright/test';
import { config } from "../Config/config.js";
import "../Helpers/hooks.js"; // Import hooks to set up page objects
import { pageObjects } from "../Helpers/hooks.js";


test("verify successful checkoutof products",async()=>{
    await pageObjects.login.loginHappyFlow();
    await pageObjects.products.add_to_cart();
    await pageObjects.checkout.Checkout_products_Happyflow();
    await expect(pageObjects.checkout.elements.ordersuccess).toHaveText("Thank you for your order!")
});