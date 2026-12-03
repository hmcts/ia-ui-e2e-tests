import { Page, Locator, expect } from '@playwright/test';
import { CuiBase } from '../../cui-base';

export class ChangeRepresentationPage extends CuiBase {
  constructor(page: Page) {
    super(page);
  }

  public readonly $interactive = {
    backLink: this.page.getByRole('link', { name: 'Back', exact: true }),
    documentDownloadButton: this.page.getByRole('button', { name: 'Document download', exact: true }),
    contactUsForHelpDetails: this.page.getByText('Contact us for help', { exact: true }),
  } as const satisfies Record<string, Locator>;

  private readonly giveYourLegalRepTextLocator = this.page.locator('p', { hasText: 'Give your legal representative the following information' });
  private readonly downloadDocumentHeadingLocator = this.page.getByRole('heading', {
    level: 2,
    name: 'Download a document to give to your legal representative',
    exact: true,
  });

  public readonly $static = {
    pageHeading: this.page.getByRole('heading', { level: 1, name: 'If you are no longer representing yourself', exact: true }),
    hiredLegalRepText: this.page.locator('p', { hasText: 'If you have hired a legal representative' }),
    giveYourLegalRepText: this.giveYourLegalRepTextLocator,
    legalRepAccessDetailsBulletPoint: this.giveYourLegalRepTextLocator.locator('+ ul li'),
    legalRepWillUseThisInformationText: this.page.locator('p', { hasText: 'Your legal representative will use this information' }),
    downloadDocumentHeading: this.downloadDocumentHeadingLocator,
    clickTheDownloadButtonText: this.downloadDocumentHeadingLocator.locator('+ p'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({ urlPath: 'change-representation', pageHeading: this.$static.pageHeading });
  }

  public async verifyAllTextOnPage(): Promise<void> {
    await Promise.all([
      expect(this.$static.hiredLegalRepText).toBeVisible(),
      expect(this.$static.hiredLegalRepText).toHaveText(
        'If you have hired a legal representative to take on your appeal, you will need to give them some information so they can access your case.',
      ),

      expect(this.$static.giveYourLegalRepText).toBeVisible(),
      expect(this.$static.giveYourLegalRepText).toHaveText('Give your legal representative the following information:'),

      expect(this.$static.legalRepWillUseThisInformationText).toBeVisible(),
      expect(this.$static.legalRepWillUseThisInformationText).toHaveText(
        'Your legal representative will use this information to tell the Tribunal that they are now appealing on your behalf and get access to your case.',
      ),

      expect(this.$static.downloadDocumentHeading).toBeVisible(),

      expect(this.$static.clickTheDownloadButtonText).toBeVisible(),
      expect(this.$static.clickTheDownloadButtonText).toHaveText(
        'Click the download button to save a document that you can email or post to your legal representative. The document includes all the information your legal representative will need to access your case.',
      ),

      expect(this.$interactive.documentDownloadButton).toBeVisible(),
      expect(this.$interactive.contactUsForHelpDetails).toBeVisible(),
    ]);
  }

  public async verifyLegalRepAccessDetails(options: { applicantName: string }): Promise<void> {
    await Promise.all([
      expect(this.$static.legalRepAccessDetailsBulletPoint).toHaveCount(3),
      expect(this.$static.legalRepAccessDetailsBulletPoint.nth(0)).toHaveText(/^\s*Online case reference number:\s*\d{4}-\d{4}-\d{4}-\d{4}\s*$/),
      expect(this.$static.legalRepAccessDetailsBulletPoint.nth(1)).toHaveText(`Name: ${options.applicantName}`),
      expect(this.$static.legalRepAccessDetailsBulletPoint.nth(2)).toBeVisible(),
      expect(this.$static.legalRepAccessDetailsBulletPoint.nth(2)).toContainText('Date of birth:'),
    ]);
  }

  public async getLegalRepAccessDetails(): Promise<{ onlineCaseReferenceNumber: string; name: string }> {
    const [onlineCaseReferenceNumber, name] = await Promise.all(
      [0, 1].map(async (index) =>
        (await this.$static.legalRepAccessDetailsBulletPoint.nth(index).innerText()).replace(/^[^:]+:\s*/, '').trim(),
      ),
    );

    return { onlineCaseReferenceNumber, name };
  }
}
