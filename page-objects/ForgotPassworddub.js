import { expect, Locator, Page } from '@playwright/test';

export class ForgetPasswordPage {
  forgotPasswordTitle = Locator
  forgotPasswordDescription = Locator
  emailInput = Locator
  sendPasswordButton = Locator
  
  // Init selectors using constructor
  constructor(page = Page) {
    this.page = page
    this.forgotPasswordTitle = page.getByRole('heading', { name: 'Forgotten Password' })
    // this.forgotPasswordDescription = page.getByText('So you forgot your password? Give us your email address and we will email it to you.', { exact: true })
    this.forgotPasswordDescription = page.locator('.offset3 span6')
    this.emailInput = page.getByRole('textbox', { name: 'Email' })
    this.sendPasswordButton = page.locator('//input[@value="Send Password"]')
  }

  async enterEmailIdForForgotPassword(email) {
    await this.emailInput.type(email);
  }

  async sendPasswordClick() {
    await this.sendPasswordButton.click();
  }

  async assertforgotPasswordTitle() {
    await expect(this.forgotPasswordTitle).toHaveText('Forgotten Password');
  }

  async assertforgotPasswordDescription() {
    await expect(this.forgotPasswordDescription).toContainText('So you forgot your password? Give us your email address and we will email it to you.');
  }

  async assertPasswordSentDescription(email) {
    await expect(this.forgotPasswordDescription).toContainText('Your password will be sent to the following email: '+email);
  }

}