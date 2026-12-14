import { Page, Locator, expect } from '@playwright/test';
import { ExuiBase } from '../../../../exui-base';

type ApplicationSummaryType = 'Type of application' | 'Application details' | 'Documents supporting application' | 'Date application was made';
type ApplicationDecisionType = 'Granted' | 'Refused';

export class DecideAnApplicationPage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public $applicationSummaryLocator = (label: ApplicationSummaryType): Locator => {
    return this.page.locator('#makeAnApplicationFieldsLabel td').getByText(label, { exact: true });
  };

  public $applicationSummaryValueLocator(label: ApplicationSummaryType): Locator {
    return this.page
      .locator('#makeAnApplicationFieldsLabel tr')
      .filter({ has: this.page.locator('td').getByText(label, { exact: true }) })
      .locator('td')
      .nth(1);
  }

  public readonly $inputs = {
    reasonsForDecisionInput: this.page.locator('textarea[id="makeAnApplicationDecisionReason"]'),
  } as const satisfies Record<string, Locator>;

  public readonly $interactive = {
    applicationGrantedRadio: this.page.locator('input[id="makeAnApplicationDecision-Granted"]'),
    applicationRefusedRadio: this.page.locator('input[id="makeAnApplicationDecision-Refused"]'),
    continueButton: this.$commonElements.continueButton,
    previousButton: this.$commonElements.previousButton,
    cancelButton: this.$commonElements.cancelButton,
  } as const satisfies Record<string, Locator>;

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Decide an application', exact: true }),
    caseRecordHeading: this.$commonElements.caseRecordHeading,
    reviewApplicationAdviceText: this.page.locator('#decideAnApplicationReviewAdvice p'),
    applicationHeading: this.page.locator('#decideAnApplicationHeader h2'),
    decisionLabel: this.page.locator('#makeAnApplicationDecision legend span'),
    applicationGrantedLabel: this.page.locator('label[for="makeAnApplicationDecision-Granted"]'),
    applicationRefusedLabel: this.page.locator('label[for="makeAnApplicationDecision-Refused"]'),
    reasonsForDecisionLabel: this.page.locator('label[for="makeAnApplicationDecisionReason"] span'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'trigger/decideAnApplication/decideAnApplicationdecideAnApplication',
      pageHeading: this.$static.pageHeading,
    });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.caseRecordHeading).toBeVisible(),
      expect(this.$static.reviewApplicationAdviceText).toBeVisible(),
      expect(this.$static.reviewApplicationAdviceText).toHaveText(
        'Review the application and any evidence before recording the decision and the reasons for the decision.',
      ),
      expect(this.$static.decisionLabel).toBeVisible(),
      expect(this.$static.decisionLabel).toHaveText('Decision'),
      expect(this.$static.applicationGrantedLabel).toBeVisible(),
      expect(this.$static.applicationGrantedLabel).toHaveText('Application granted'),
      expect(this.$static.applicationRefusedLabel).toBeVisible(),
      expect(this.$static.applicationRefusedLabel).toHaveText('Application refused'),
      expect(this.$static.reasonsForDecisionLabel).toBeVisible(),
      expect(this.$static.reasonsForDecisionLabel).toHaveText('Reasons for decision'),
    ]);
  }

  public async completePageAndContinue(options: { decision: ApplicationDecisionType; reasonsForDecision: string }): Promise<void> {
    const decisionRadio =
      options.decision === 'Granted' ? this.$interactive.applicationGrantedRadio : this.$interactive.applicationRefusedRadio;
    await decisionRadio.check();
    await expect(decisionRadio).toBeChecked();

    await this.$inputs.reasonsForDecisionInput.fill(options.reasonsForDecision);
    await expect(this.$inputs.reasonsForDecisionInput).toHaveValue(options.reasonsForDecision);

    await this.navigationClick(this.$interactive.continueButton);
  }
}
