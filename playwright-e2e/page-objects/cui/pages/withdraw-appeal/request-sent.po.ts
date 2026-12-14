import { Page, Locator, expect } from '@playwright/test';
import { CuiBase } from '../../cui-base';

export class RequestSentPage extends CuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $interactive = {
    seeYourAppealProgressButton: this.page.getByRole('button', { name: 'See your appeal progress', exact: true }),
  } as const satisfies Record<string, Locator>;

  private readonly whatHappensNextLocator = this.page.getByRole('heading', { level: 2, name: 'What happens next', exact: true });

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Your request has been sent to the Tribunal', exact: true }),
    whatHappensNextHeading: this.whatHappensNextLocator,
    whatHappensNextText: this.whatHappensNextLocator.locator('+ div p').first(),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({ urlPath: 'request-sent', pageHeading: this.$static.pageHeading });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.whatHappensNextHeading).toBeVisible(),

      expect(this.$static.whatHappensNextText).toHaveText(
        'The Tribunal should contact you within five working days to tell you if it will grant or refuse your request but it might take longer than that.',
      ),
      expect(this.$static.whatHappensNextText).toBeVisible(),
    ]);
  }

  public async seeYourAppealProgress(): Promise<void> {
    await this.navigationClick(this.$interactive.seeYourAppealProgressButton);
  }
}
