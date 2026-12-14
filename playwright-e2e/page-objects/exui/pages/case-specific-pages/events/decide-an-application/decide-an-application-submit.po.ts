import { Page, Locator } from '@playwright/test';
import { ExuiBase } from '../../../../exui-base';

type DecideAnApplicationSubmitQuestionsType = 'Application' | 'Decision' | 'Reasons for decision';

export class DecideAnApplicationSubmitPage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public $questionLocator = (question: DecideAnApplicationSubmitQuestionsType): Locator =>
    this.page.locator('tr [class*="case-field-label"]').getByText(question, { exact: true });

  public $questionValueLocator(question: DecideAnApplicationSubmitQuestionsType): Locator {
    return this.page
      .locator('tr', { has: this.page.locator('[class*="case-field-label"]').getByText(question, { exact: true }) })
      .locator('td[class*="case-field-content"]');
  }

  public $changeAnswerToQuestionLocator(question: DecideAnApplicationSubmitQuestionsType): Locator {
    return this.page
      .locator('tr', { has: this.page.locator('[class*="case-field-label"]').getByText(question, { exact: true }) })
      .locator('td[class*="change case-field"] span', { hasText: 'Change' });
  }

  public readonly $interactive = {
    recordDecisionButton: this.page.getByRole('button', { name: 'Record decision', exact: true }),
    previousButton: this.$commonElements.previousButton,
    cancelLink: this.page.getByRole('link', { name: 'Cancel', exact: true }),
  } as const satisfies Record<string, Locator>;

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Decide an application', exact: true }),
    caseRecordHeading: this.$commonElements.caseRecordHeading,
    checkYourAnswersHeading: this.page.getByRole('heading', { level: 2, name: 'Check your answers', exact: true }),
    checkInformationText: this.page.locator('span', { hasText: 'Check the information' }),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'trigger/decideAnApplication/submit',
      pageHeading: this.$static.pageHeading,
    });
  }

  public async recordDecision(): Promise<void> {
    await this.navigationClick(this.$interactive.recordDecisionButton);
  }
}
