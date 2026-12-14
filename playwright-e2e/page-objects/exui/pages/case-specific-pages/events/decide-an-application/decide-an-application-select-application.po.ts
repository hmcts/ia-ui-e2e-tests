import { Page, Locator, expect } from '@playwright/test';
import { ExuiBase } from '../../../../exui-base';

export class DecideAnApplicationSelectApplicationPage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $interactive = {
    applicationDropdown: this.page.locator('select[id="makeAnApplicationsList"]'),
    continueButton: this.$commonElements.continueButton,
    previousButton: this.$commonElements.previousButton,
    cancelButton: this.$commonElements.cancelButton,
  } as const satisfies Record<string, Locator>;

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Decide an application', exact: true }),
    caseRecordHeading: this.$commonElements.caseRecordHeading,
    selectApplicationText: this.page.locator('p').getByText('Select the application that you are deciding.', { exact: true }),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'trigger/decideAnApplication/decideAnApplicationselectMakeAnApplication',
      pageHeading: this.$static.pageHeading,
    });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.caseRecordHeading).toBeVisible(),
      expect(this.$static.selectApplicationText).toBeVisible(),
      expect(this.$interactive.applicationDropdown).toBeVisible(),
    ]);
  }

  public async completePageAndContinue(options: { application: string }): Promise<void> {
    await this.$interactive.applicationDropdown.selectOption({ label: options.application });
    await expect(this.$interactive.applicationDropdown.locator('option:checked')).toHaveText(options.application);

    await this.navigationClick(this.$interactive.continueButton);
  }
}
