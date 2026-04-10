
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  constructor(page: Page){ super(page); }
  async gotoAdmin(){
    await this.page.getByRole('link',{name:'Admin'}).click();
  }
  async searchUser(username:string){
    await this.page.getByPlaceholder('Search').fill(username);
    await this.page.keyboard.press('Enter');
  }
}
