import { Page, Locator } from "@playwright/test";

export class SignInPage {
  readonly page: Page;
  readonly emailField: Locator;
  readonly passwordField: Locator;
  readonly privacyPolicyCheckbox: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailField = page.locator('input[name="user[email]"]');
    this.passwordField = page.locator('input[name="user[password]"]');

    this.privacyPolicyCheckbox = page
      .locator("label")
      .filter({ hasText: "I have read and understood" })
      .locator("div");
    this.signInButton = page.locator('input[class="button primary"]');
  }

  async navigate() {
    await this.page.goto("https://ais.usvisa-info.com/en-co/niv/users/sign_in");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async login(username: string, password: string) {
    await this.emailField.fill(username);
    await this.passwordField.fill(password);
    await this.privacyPolicyCheckbox.click();
    await this.signInButton.click();
  }
}
