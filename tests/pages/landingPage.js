import { expect } from '@playwright/test';
import { STRINGS } from '../utils/commonStrings';

export class LandingPage {
  constructor(page) {
    this.page = page;
    // Use stable test id for the radio control; role selector matched multiple elements in strict mode
    this.coverageRadio = page.getByTestId('LandingPage.genderSelection.male');
    this.continueButton = page.getByTestId('landing-index-page-continue-button');
    this.firstNameInput = page.getByTestId('first-name-input');
    this.lastNameInput = page.getByTestId('last-name-input');
    this.emailInput = page.getByTestId('email-input');
    this.nextButton = page.getByTestId('continue-button');
    this.stateSelect = page.getByTestId('state-select');
    this.checkStateButton = page.getByTestId('check-state-button');
    this.notAvailableHeading = page.getByRole('heading', { name: STRINGS.unavailableAreaMessage });
  }

  async open() {
    await this.page.goto('https://start.honehealth.com/hermes/landing');
  }

  async chooseCoverageOption() {
    await this.coverageRadio.click();
    await this.continueButton.click();
  }

  async fillPersonalInfo({ firstName, lastName, email }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
  }

  async continueToStateCheck() {
    await this.page.locator('span').first().click();
    await this.nextButton.click();
  }

  async checkState(state) {
    await this.stateSelect.selectOption(state);
    await this.checkStateButton.click();
  }

  async expectNotAvailableMessage() {
    await expect(this.notAvailableHeading).toBeVisible();
  }
}
