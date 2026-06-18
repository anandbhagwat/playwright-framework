import { Page, expect} from "@playwright/test";
import { Utils } from "../utils/utils";
export class BasePage{

    readonly utils;
    constructor (protected page : Page){
        this.utils = new Utils(page);
        
    }
    
    
    async open(url:string ){
       await  this.page.goto(url);

    }

    async reloadPage(){
        await this.page.reload();
    }

    async  getPageTitle(){

        return await this.page.title();

    }

    async getCurrentURL(){

        return this.page.url();
    }

    async takeScreenshot(name: String){

        await this.page.screenshot({path : './artifacts/screenshots/'+name+'.png',fullPage:true});

    }

}