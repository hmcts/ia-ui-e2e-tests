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
}
