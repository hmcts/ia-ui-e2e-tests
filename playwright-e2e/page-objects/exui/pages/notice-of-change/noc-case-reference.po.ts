import { Locator, Page, expect } from '@playwright/test';
import { ExuiBase } from '../../exui-base';

export class NocCaseReferencePage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $inputs = {
    onlineCaseReferenceNumberInput: this.page.locator('input[id="caseRef"]'),
  } as const satisfies Record<string, Locator>;

  public readonly $interactive = {
    backLink: this.page.getByRole('link', { name: 'Back', exact: true }),
    continueButton: this.$commonElements.continueButton,
  } as const satisfies Record<string, Locator>;

  private readonly youCanUseThisNoticeOfChangeTextLocator = this.page.locator('p', { hasText: 'You can use this notice of change' });

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Notice of change', exact: true }),
    youCanUseThisNoticeOfChangeText: this.youCanUseThisNoticeOfChangeTextLocator,
    inPlaceOfBulletPoint: this.youCanUseThisNoticeOfChangeTextLocator.locator('+ ul li'),
    onlineCaseReferenceNumberLabel: this.page.locator('label[for="caseRef"] span'),
    onlineCaseReferenceNumberHint: this.page.locator('span[id="caseRef-hint"]'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'noc',
      pageHeading: this.$static.pageHeading,
    });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.youCanUseThisNoticeOfChangeText).toBeVisible(),
      expect(this.$static.youCanUseThisNoticeOfChangeText).toHaveText(
        "You can use this notice of change (sometimes called a 'notice of acting') to get access to the digital case file in place of:",
      ),
      expect(this.$static.inPlaceOfBulletPoint.nth(0)).toBeVisible(),
      expect(this.$static.inPlaceOfBulletPoint.nth(0)).toHaveText('a client acting in person'),
      expect(this.$static.inPlaceOfBulletPoint.nth(1)).toBeVisible(),
      expect(this.$static.inPlaceOfBulletPoint.nth(1)).toHaveText("a legal representative previously acting on your client's behalf"),
      expect(this.$static.onlineCaseReferenceNumberLabel).toBeVisible(),
      expect(this.$static.onlineCaseReferenceNumberLabel).toHaveText('Online case reference number'),
      expect(this.$static.onlineCaseReferenceNumberHint).toBeVisible(),
      expect(this.$static.onlineCaseReferenceNumberHint).toHaveText(
        'This is a 16-digit number from MyHMCTS, for example 1111-2222-3333-4444',
      ),
    ]);
  }

  public async completePageAndContinue(options: { onlineCaseReferenceNumber: string }): Promise<void> {
    await this.$inputs.onlineCaseReferenceNumberInput.fill(options.onlineCaseReferenceNumber);
    await expect(this.$inputs.onlineCaseReferenceNumberInput).toHaveValue(options.onlineCaseReferenceNumber);

    await this.$interactive.continueButton.click();
  }
}
