import test from "node:test";

export const config = {
  baseUrl: "https://www.saucedemo.com/",
  browser: "chromium",
  headless: true,
  //Test data 
  testData: {
    validData:{
    username: 'standard_user',
    password: 'secret_sauce'
    },
    invalidData:{
        username: 'abc',
        password: 'abc'
    },
    productname:{
      products:["Sauce Labs Backpack","Sauce Labs Fleece Jacket","Test.allTheThings() T-Shirt (Red)"]
    },
    deliverydetails:{
      firstname:'test',
      lastname:'user',
      postalcode:'600001'
    }
    
  }
};
