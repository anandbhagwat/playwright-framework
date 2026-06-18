import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage{

    constructor( page:Page){
        super(page);

    }

    async getDashboardPageTitle(){

        return await this.page.title();

    }

    async verifyDashboardPageContents(){

        return await this.page.title();

    }
    
}