import {Locator, Page} from '@playwright/test';
import { Utils } from '../utils/utils';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage{

    readonly userNameTextBox: Locator;
    readonly passwordTextBox: Locator;
    readonly loginButton: Locator;
    readonly incorrectCredText: Locator;

    readonly utils;

    constructor(page:Page){

        super(page);

        this.userNameTextBox =  this.page.getByRole('textbox', {name:'username'});

        this.passwordTextBox =  this.page.getByRole('textbox', {name:'password'});

        this.loginButton     =  this.page.getByRole('button', {name:'Login'});

        this.incorrectCredText = this.page.getByText('Invalid credentials');

        this.utils = new Utils(this.page);


    }

    
    async enterUsername(username: string){

        await this.utils.waitForPageToLoad();

        await this.userNameTextBox.fill(username);

    }
    async enterPassword(password: string){

        await this.passwordTextBox.fill(password);

        
    }
    async clickLogin(){

    await this.loginButton.click();

    }

    async login(username : string, password:string){
        
       await this.enterUsername(username);
       await this.enterPassword(password);
       await this.clickLogin();
    }

    async getInCorrectCredentialsMessage(){

        return await this.incorrectCredText.innerText();
    }


}