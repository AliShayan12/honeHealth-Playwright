import { test } from '@playwright/test';
import { LandingPage } from '../pages/landingPage';
import { STRINGS } from '../utils/commonStrings';

test('should show unavailable message for out-of-area state', async ({ page }) => {
  const landingPage = new LandingPage(page);

  await landingPage.open();
  await landingPage.chooseCoverageOption();
  await landingPage.fillPersonalInfo({
    firstName: STRINGS.firstName,
    lastName: STRINGS.lastName,
    email: STRINGS.email,
  });
  await landingPage.continueToStateCheck();
  await landingPage.checkState(STRINGS.state);
  await landingPage.expectNotAvailableMessage();
});
