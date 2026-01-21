import { config } from "../Config/config.js";
export class Products
{
    constructor(page)
    {
        this.page=page;
        this.elements={
            productitems: page.locator(".inventory_item_name"),
            addtocart:page.locator("(//*[text()='Add to cart'])[1]")
            

        }
    }
    async verify_product_name()
    {
        const productElements = await this.elements.productitems.all();
        const productnames = [];
        for(const element of productElements)
        {
            const name = await element.textContent();
            productnames.push(name);
          //  console.log(name);
        }
        return productnames;
    }
    async add_to_cart(productname)
    {
        // Find the product container that contains the product name
        //const productContainer = this.page.locator('.inventory_item').filter({ hasText: productname });
        // Find and click the "Add to cart" button within that product container
        await this.elements.addtocart.waitFor({ state: 'visible' });
        await this.elements.addtocart.click()
    }
    
    async add_multiple_products_to_cart()
    {
        // Add all products from config to cart
        for(const key in config.testData.productname)
        {
            const productName = config.testData.productname[key];
            await this.add_to_cart(productName);
        }
    }

}