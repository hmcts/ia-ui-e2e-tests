import { Page, Locator, expect } from '@playwright/test';
import { CuiBase } from '../../cui-base';

export class AskWithdrawPage extends CuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $inputs = {
    makeAnApplicationDetails: this.page.locator('textarea[name="makeAnApplicationDetails"]'),
  } as const satisfies Record<string, Locator>;

  public readonly $interactive = {
    continueButton: this.page.getByRole('button', { name: 'Continue', exact: true }),
    cancelLink: this.page.getByRole('link', { name: 'Cancel', exact: true }),
  } as const satisfies Record<string, Locator>;

  private readonly supportingEvidenceHeadingLocator = this.page.getByRole('heading', {
    level: 2,
    name: 'Supporting evidence for why you want to withdraw the appeal',
    exact: true,
  });
  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Ask to withdraw the appeal', exact: true }),
    noLongerWantToAppealText: this.page.locator('label[for="makeAnApplicationDetails"] p').nth(0),
    tellTheTribunalWhyText: this.page.locator('label[for="makeAnApplicationDetails"] p').nth(1),
    whyDoYouWantToWithdrawHint: this.page.locator('#makeAnApplicationDetails-hint'),
    supportingEvidenceHeading: this.supportingEvidenceHeadingLocator,
    supportingEvidenceText: this.supportingEvidenceHeadingLocator.locator('+ p'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({ urlPath: 'ask-withdraw', pageHeading: this.$static.pageHeading });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.noLongerWantToAppealText).toHaveText(
        'If you no longer want to appeal the Home Office decision to refuse your application to stay in or enter the UK, you can ask to withdraw the appeal.',
      ),
      expect(this.$static.noLongerWantToAppealText).toBeVisible(),

      expect(this.$static.tellTheTribunalWhyText).toHaveText(
        'You need to tell the Tribunal why you want to withdraw the appeal. You should provide supporting evidence for your answer if you have any.',
      ),
      expect(this.$static.tellTheTribunalWhyText).toBeVisible(),

      expect(this.$static.whyDoYouWantToWithdrawHint).toHaveText('Why do you want to withdraw the appeal?'),
      expect(this.$static.whyDoYouWantToWithdrawHint).toBeVisible(),

      expect(this.$static.supportingEvidenceHeading).toBeVisible(),

      expect(this.$static.supportingEvidenceText).toHaveText(
        'You will be able to add supporting evidence for your answer on the next page if you want to',
      ),
      expect(this.$static.supportingEvidenceText).toBeVisible(),
    ]);
  }

  public async completePageAndContinue(options: { reasonForWithdrawal: string }): Promise<void> {
    await this.$inputs.makeAnApplicationDetails.fill(options.reasonForWithdrawal);
    await expect(this.$inputs.makeAnApplicationDetails).toHaveValue(options.reasonForWithdrawal);
    await this.navigationClick(this.$interactive.continueButton);
  }
}
