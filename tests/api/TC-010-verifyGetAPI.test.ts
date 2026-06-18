import {test, expect} from '@playwright/test'

test.describe("API Testing",()=>{

    test("Get API test", async({request})=>{

        const response =await request.get("https://jsonplaceholder.typicode.com/userss?id=0");

        await expect (await response.ok);

    })
})