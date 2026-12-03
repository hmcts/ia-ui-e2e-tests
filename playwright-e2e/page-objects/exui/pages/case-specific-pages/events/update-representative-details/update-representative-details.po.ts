import { Page, Locator, expect } from '@playwright/test';
import { ExuiBase } from '../../../../exui-base';

export class UpdateRepresentativeDetailsPage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $inputs = {
    companyInput: this.page.locator('input[id="updateLegalRepCompany"]'),
    givenNamesInput: this.page.locator('input[id="updateLegalRepName"]'),
    familyNameInput: this.page.locator('input[id="updateLegalRepFamilyName"]'),
    emailAddressInput: this.page.locator('input[id="updateLegalRepEmailAddress"]'),
    contactNumberInput: this.page.locator('input[id="updateLegalRepMobilePhoneNumber"]'),
    ownReferenceInput: this.page.locator('input[id="updateLegalRepReferenceNumber"]'),
  } as const satisfies Record<string, Locator>;

  public readonly $interactive = {
    continueButton: this.$commonElements.continueButton,
    previousButton: this.$commonElements.previousButton,
    cancelButton: this.$commonElements.cancelButton,
  } as const satisfies Record<string, Locator>;

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Update representative details', exact: true }),
    caseRecordHeading: this.$commonElements.caseRecordHeading,
    companyLabel: this.page.locator('label[for="updateLegalRepCompany"] span'),
    givenNamesLabel: this.page.locator('label[for="updateLegalRepName"] span'),
    familyNameLabel: this.page.locator('label[for="updateLegalRepFamilyName"] span'),
    emailAddressLabel: this.page.locator('label[for="updateLegalRepEmailAddress"] span'),
    emailAddressHint: this.page.locator('label[for="updateLegalRepEmailAddress"] + span[class="form-hint"]'),
    contactNumberLabel: this.page.locator('label[for="updateLegalRepMobilePhoneNumber"] span'),
    ownReferenceLabel: this.page.locator('label[for="updateLegalRepReferenceNumber"] span'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'trigger/updateLegalRepDetails/updateLegalRepDetailsupdateLegalRepDetails',
      pageHeading: this.$static.pageHeading,
    });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.caseRecordHeading).toBeVisible(),
      expect(this.$static.companyLabel).toBeVisible(),
      expect(this.$static.companyLabel).toHaveText('Company'),
      expect(this.$static.givenNamesLabel).toBeVisible(),
      expect(this.$static.givenNamesLabel).toHaveText('Given names'),
      expect(this.$static.familyNameLabel).toBeVisible(),
      expect(this.$static.familyNameLabel).toHaveText('Family name'),
      expect(this.$static.emailAddressLabel).toBeVisible(),
      expect(this.$static.emailAddressLabel).toHaveText('Email'),
      expect(this.$static.emailAddressHint).toBeVisible(),
      expect(this.$static.emailAddressHint).toHaveText('This is for correspondence only. You cannot change your sign-in email.'),
      expect(this.$static.contactNumberLabel).toBeVisible(),
      expect(this.$static.contactNumberLabel).toHaveText('Contact number'),
      expect(this.$static.ownReferenceLabel).toBeVisible(),
      expect(this.$static.ownReferenceLabel).toHaveText('Own reference'),
    ]);
  }

  public async completePageAndContinue(options: {
    company: string;
    givenNames: string;
    familyName: string;
    emailAddress: string;
    contactNumber: string;
    ownReference: string;
  }): Promise<void> {
    await this.$inputs.companyInput.fill(options.company);
    await expect(this.$inputs.companyInput).toHaveValue(options.company);

    await this.$inputs.givenNamesInput.fill(options.givenNames);
    await expect(this.$inputs.givenNamesInput).toHaveValue(options.givenNames);

    await this.$inputs.familyNameInput.fill(options.familyName);
    await expect(this.$inputs.familyNameInput).toHaveValue(options.familyName);

    await this.$inputs.emailAddressInput.fill(options.emailAddress);
    await expect(this.$inputs.emailAddressInput).toHaveValue(options.emailAddress);

    await this.$inputs.contactNumberInput.fill(options.contactNumber);
    await expect(this.$inputs.contactNumberInput).toHaveValue(options.contactNumber);

    await this.$inputs.ownReferenceInput.fill(options.ownReference);
    await expect(this.$inputs.ownReferenceInput).toHaveValue(options.ownReference);

    await this.navigationClick(this.$interactive.continueButton);
  }
}
