import { config } from "../Config/config.js";

export class Login {
    constructor(page) {
        this.page = page;
    
        this.elements = {
            userName: page.getByPlaceholder("Username"),
            password: page.getByPlaceholder("Password"),
            loginBtn: page.locator("//input[@type='submit']"),
            empty_fields_errormsg: page.locator('[data-test="error"]')
        };
    }
    
    async loginHappyFlow() {
        await this.elements.userName.fill(config.testData.validData.username);
        await this.elements.password.fill(config.testData.validData.password);
        await this.elements.loginBtn.click();
    }
    async emptyFieldsLoginValidation() {
        await this.elements.loginBtn.click();
        await this.elements.empty_fields_errormsg.waitFor({ state: "visible" });
    }
    async logininvalid_inputs() {
        await this.elements.userName.fill(config.testData.invalidData.username);
        await this.elements.password.fill(config.testData.invalidData.password);
        await this.elements.loginBtn.click();
        await this.elements.empty_fields_errormsg.waitFor({ state: "visible" });
    }
}
