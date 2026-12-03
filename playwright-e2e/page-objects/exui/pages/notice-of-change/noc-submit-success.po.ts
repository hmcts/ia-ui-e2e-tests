import { Locator, Page, expect } from '@playwright/test';
import { ExuiBase } from '../../exui-base';

export class NocSubmitSuccessPage extends ExuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $interactive = {
    viewThisCaseLink: this.page.getByRole('link', { name: 'View this case', exact: true }),
    viewCaseListLink: this.page.getByRole('link', { name: 'View case list', exact: true }),
  } as const satisfies Record<string, Locator>;

  private readonly whatHappensNextHeadingLocator = this.page.getByRole('heading', { level: 2, name: 'What happens next', exact: true });

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'Notice of change successful' }),
    nowRepresentingClientText: this.page.locator('div[class*="govuk-panel__body"]'),
    emailSentToLegalRepText: this.page.locator('p', { hasText: "we've sent an email to their legal representative" }),
    whatHappensNextHeading: this.whatHappensNextHeadingLocator,
    caseWillAppearInCaseListText: this.whatHappensNextHeadingLocator.locator('+ p'),
    amendCaseDetailsWarningText: this.page.locator('strong[class*="govuk-warning-text__text"]'),
    informAllPartiesText: this.page.locator('p', { hasText: 'You must also inform all parties involved in the case.' }),
    noFurtherDocumentsText: this.page.locator('p', { hasText: "you don't need to file any further documents" }),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({
      urlPath: 'noc',
      pageHeading: this.$static.pageHeading,
      timeout: 15_000,
    });
  }

  public async verifyAllTextOnPage(options: { onlineCaseReferenceNumber: string }): Promise<void> {
    await Promise.all([
      expect(this.$static.nowRepresentingClientText).toBeVisible(),
      expect(this.$static.nowRepresentingClientText).toHaveText(`You're now representing a client on case ${options.onlineCaseReferenceNumber}`),
      expect(this.$static.emailSentToLegalRepText).toBeVisible(),
      expect(this.$static.emailSentToLegalRepText).toHaveText("If the client had legal representation, we've sent an email to their legal representative."),
      expect(this.$static.whatHappensNextHeading).toBeVisible(),
      expect(this.$static.caseWillAppearInCaseListText).toBeVisible(),
      expect(this.$static.caseWillAppearInCaseListText).toHaveText('This case will now appear in your case list.'),
      expect(this.$static.amendCaseDetailsWarningText).toBeVisible(),
      expect(this.$static.amendCaseDetailsWarningText).toContainText(
        'You should now amend the case details, for example the unique legal representative reference, the address for service and email address.',
      ),
      expect(this.$static.informAllPartiesText).toBeVisible(),
      expect(this.$static.informAllPartiesText).toHaveText('You must also inform all parties involved in the case.'),
      expect(this.$static.noFurtherDocumentsText).toBeVisible(),
      expect(this.$static.noFurtherDocumentsText).toHaveText(
        "This is a new online process - you don't need to file any further documents in relation to the notice of change to the court.",
      ),
      expect(this.$interactive.viewThisCaseLink).toBeVisible(),
      expect(this.$interactive.viewCaseListLink).toBeVisible(),
    ]);
  }

  public async clickViewThisCaseLink(): Promise<void> {
    await this.navigationClick(this.$interactive.viewThisCaseLink);
  }
}
