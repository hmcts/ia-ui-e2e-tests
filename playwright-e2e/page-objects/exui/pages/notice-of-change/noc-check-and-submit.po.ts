import { Locator, Page, expect } from '@playwright/test';
import { ExuiBase } from '../../exui-base';

type NocCheckAndSubmitQuestionsType = 'Request' | 'Case number' | 'First Name' | 'Last Name';

export class NocCheckAndSubmitPage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public $questionLocator = (question: NocCheckAndSubmitQuestionsType): Locator =>
    this.page.locator('[class*="govuk-summary-list__key"]').getByText(question, { exact: true });

  public $questionValueLocator(question: NocCheckAndSubmitQuestionsType): Locator {
    return this.page
      .locator('[class*="govuk-summary-list__row"]', {
        has: this.page.locator('[class*="govuk-summary-list__key"]').getByText(question, { exact: true }),
      })
      .locator('[class*="govuk-summary-list__value"]');
  }

  public $changeAnswerToQuestionLocator(question: NocCheckAndSubmitQuestionsType): Locator {
    return this.page
      .locator('[class*="govuk-summary-list__row"]', {
        has: this.page.locator('[class*="govuk-summary-list__key"]').getByText(question, { exact: true }),
      })
      .getByRole('button', { name: 'Change', exact: true });
  }

  public readonly $inputs = {
    detailsAreAccurateCheckbox: this.page.locator('input[id="affirmation"]'),
    servedNoticeOnEveryPartyCheckbox: this.page.locator('input[id="notifyEveryParty"]'),
  } as const satisfies Record<string, Locator>;

  public readonly $interactive = {
    backLink: this.page.getByRole('link', { name: 'Back', exact: true }),
    submitButton: this.page.getByRole('button', { name: 'Submit', exact: true }),
  } as const satisfies Record<string, Locator>;

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Check and submit', exact: true }),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'noc',
      pageHeading: this.$static.pageHeading,
    });
  }

  public async submitNoticeOfChange(): Promise<void> {
    await this.$inputs.detailsAreAccurateCheckbox.check();
    await this.$inputs.servedNoticeOnEveryPartyCheckbox.check();
    await Promise.all([
      expect(this.$inputs.detailsAreAccurateCheckbox).toBeChecked(),
      expect(this.$inputs.servedNoticeOnEveryPartyCheckbox).toBeChecked(),
    ]);

    await this.navigationClick(this.$interactive.submitButton, this.$static.pageHeading);
  }
}
