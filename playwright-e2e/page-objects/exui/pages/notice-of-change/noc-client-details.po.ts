import { Locator, Page, expect } from '@playwright/test';
import { ExuiBase } from '../../exui-base';

export class NocClientDetailsPage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $inputs = {
    firstNameInput: this.page.locator('input[id="NoCChallengeQ1"]'),
    lastNameInput: this.page.locator('input[id="NoCChallengeQ2"]'),
  } as const satisfies Record<string, Locator>;

  public readonly $interactive = {
    backLink: this.page.getByRole('link', { name: 'Back', exact: true }),
    continueButton: this.$commonElements.continueButton,
  } as const satisfies Record<string, Locator>;

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: "Enter your client's details", exact: true }),
    enterClientDetailsExactlyText: this.page.locator('p', { hasText: 'You must enter the client details exactly' }),
    firstNameLabel: this.page.locator('label[for="NoCChallengeQ1"] span'),
    lastNameLabel: this.page.locator('label[for="NoCChallengeQ2"] span'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'noc',
      pageHeading: this.$static.pageHeading,
    });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.enterClientDetailsExactlyText).toBeVisible(),
      expect(this.$static.enterClientDetailsExactlyText).toHaveText(
        'You must enter the client details exactly as they\'re written on the case, including any mistakes. If the client\'s name is Smyth but it has been labelled "Smith", you should enter Smith. Please ensure that you are only performing a notice of change on behalf of the client that you are representing.',
      ),
      expect(this.$static.firstNameLabel).toBeVisible(),
      expect(this.$static.firstNameLabel).toHaveText('First Name'),
      expect(this.$static.lastNameLabel).toBeVisible(),
      expect(this.$static.lastNameLabel).toHaveText('Last Name'),
    ]);
  }

  public async completePageAndContinue(options: { firstName: string; lastName: string }): Promise<void> {
    await this.$inputs.firstNameInput.fill(options.firstName);
    await this.$inputs.lastNameInput.fill(options.lastName);
    await Promise.all([
      expect(this.$inputs.firstNameInput).toHaveValue(options.firstName),
      expect(this.$inputs.lastNameInput).toHaveValue(options.lastName),
    ]);

    await this.navigationClick(this.$interactive.continueButton, this.$static.pageHeading);
  }
}
