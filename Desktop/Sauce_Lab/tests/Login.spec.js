import { test, expect } from '@playwright/test';
import { config } from "../Config/config.js";
import "../Helpers/hooks.js"; // Import hooks to set up page objects
import { pageObjects } from "../Helpers/hooks.js";

test("verify the happyflow for login page", async () => {
    await pageObjects.login.loginHappyFlow();
    await expect(pageObjects.login.page).toHaveURL(config.baseUrl + "inventory.html");
});

test("verify the login page validation by giving empty inputs", async () => {
    await pageObjects.login.emptyFieldsLoginValidation();
    await expect(pageObjects.login.elements.empty_fields_errormsg).toHaveText("Epic sadface: Username is required");
});

test("verify the login page validation by giving invalid input", async () => {
    await pageObjects.login.logininvalid_inputs();
    await expect(pageObjects.login.elements.empty_fields_errormsg).toHaveText("Epic sadface: Username and password do not match any user in this service");
});