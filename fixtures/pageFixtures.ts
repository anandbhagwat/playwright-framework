import {test as base} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'

type myFixtures ={
    loginPage : LoginPage;
    dashboardPage : DashboardPage;
};

export const test = base.extend<myFixtures>({
    
})