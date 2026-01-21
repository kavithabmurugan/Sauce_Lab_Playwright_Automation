import { test } from "@playwright/test";
import { config } from "../Config/config.js";
import { Login } from "../Pages/Login.js";
import { Products } from "../Pages/Products.js";
import { Checkout } from "../Pages/Checkout.js";    
import { chromium } from "playwright";
import { beforeAll, afterAll, beforeEach } from "@playwright/test"

let browser = null;
let context = null;
let page = null;
const pageObjects = {};

beforeAll(async function () {
    console.log("Launching browsers");
    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
});

beforeEach(async function () {
    // Create a new page for each test (makes each test independent)
    page = await context.newPage();
    await page.goto(config.baseUrl);
    
    // Initialize page objects for this test's page instance
    pageObjects.login = new Login(page);
    pageObjects.products = new Products(page);
    pageObjects.checkout=new Checkout(page);
    
});

afterAll(async function () {
    console.log("Closing the browser..");
    await context.close();
    await browser.close();
});

export { pageObjects, page };

