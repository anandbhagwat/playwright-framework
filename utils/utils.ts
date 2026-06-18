
import {Page} from '@playwright/test'

export class Utils{

constructor (private page:Page){

}

async waitForPageToLoad(){
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');

}
}