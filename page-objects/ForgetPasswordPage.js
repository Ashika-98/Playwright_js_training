//import { expect, Locator, Page } from '@playwright/test'
import { expect, Locator, Page } from '@playwright/test';
import { AbstractPage } from './AbstractPage';

export class LoginPage extends AbstractPage {
//exports.LoginPage = class LoginPage {
  // Define selectors
  // readonly page: Page
  forgetPasswordHeadingtext = Locator
  forgetPasswordtext = Locator
  emailTextbox = Locator
  sendPasswordButton = Locator
  confirmationText = Locator

  // Init selectors using constructor
  constructor(page = Page) {
    // this.page = page
    super(page)
    this.forgetPasswordHeadingtext = page.getByRole('heading', { name: 'Forgotten Password' })//page.locator('#user_login')
    // this.forgetPasswordHeadingtext = page.locator('.page-header h3')
    //this.forgetPasswordtext = page.getByRole('text',{name:'text'})
    this.emailTextbox = page.getByRoleawait('textbox', { name: 'Email' })
    this.sendPasswordButton = page.getByRole('button')
    //await page.getByRole('button')
    this.confirmationText = page.Locator(".offset3 div")
  }

  // Define login page methods
  async forgetPasswordPage(Email=String) {
    await this.emailTextbox.type(Email) 
       
  }

    

  async assertForgotPaswordText(){
    expect(this.page.forgetPasswordHeadingtext).toHaveText('Forgotten Password')

  }
    async sendPasswordClick(){
      await this.sendPasswordButton.click()
    }
    async assertcConfirmationText(){
      expect(this.page.confirmationText).toHaveText('Your password will be sent to the following email')
    }
  // }

 
  

  // async clickonsendPasswordButton() {
  //   await this.sendPasswordButton.click()

  // }
}


  // async snapshotLoginForm() {
  //   await expect(this.page.screenshot()).toMatchSnapshot('login-form.png')
  // }

  // async snapshotErrorMessage() {
  //   await expect(this.errorMessage.screenshot()).toMatchSnapshot('login-error.png')
  // }

   // async enterUserName(username = string) {
  //   await this.usernameInput.type(username)
  // }
  
  // async enterPassword(password = string) {
  //   await this.passwordInput.type(password)
  // }

  // async clickOnSignInButton() {
  //   await this.submitButton.click()
  // }