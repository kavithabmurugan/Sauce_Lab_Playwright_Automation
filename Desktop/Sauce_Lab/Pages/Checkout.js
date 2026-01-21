import { config } from "../Config/config";
import { pageObjects } from "../Helpers/hooks";

export class Checkout
{
    constructor(page)
    {
        this.page=page;
        this.elements={
            cart:page.locator("//*[@data-test='shopping-cart-link']"),
            checkout:page.locator("#checkout"),
            fname:page.locator("#first-name"),
            lname:page.locator("#last-name"),
            pcode:page.locator("#postal-code"),
            continue_btn:page.locator("#continue"),
            finishbtn:page.locator("#finish"),
            ordersuccess:page.getByText("Thank you for your order!")


        }
    }
    async Checkout_products_Happyflow()
    {
        await this.elements.cart.click();
        await this.elements.checkout.click()
        await this.elements.fname.fill(config.testData.deliverydetails.firstname)
        await this.elements.lname.fill(config.testData.deliverydetails.lastname)
        await this.elements.pcode.fill(config.testData.deliverydetails.postalcode)
        await this.elements.continue_btn.click();
        await this.elements.finishbtn.click();
        const successMsg=this.elements.ordersuccess.getByText()
        

    }

}