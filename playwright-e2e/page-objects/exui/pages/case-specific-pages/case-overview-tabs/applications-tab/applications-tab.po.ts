import { Page, Locator } from '@playwright/test';
import { CaseOverViewBase } from '../../case-overview-base';

type ApplicationDetailsType =
  | 'Applicant'
  | 'Type of application'
  | 'Application details'
  | 'Documents supporting application'
  | 'Date application was made'
  | 'Decision'
  | 'Reasons for decision'
  | 'Date of decision'
  | 'Decision maker';

export class ApplicationsTabPage extends CaseOverViewBase {
  constructor(page: Page) {
    super(page);
  }

  public $applicationPanelLocator = (applicationNumber: number): Locator => {
    return this.page
      .locator('[class="complex-panel"]')
      .filter({ has: this.page.locator('dl[class="complex-panel-title"]').getByText(`Application ${applicationNumber}`, { exact: true }) });
  };

  public $applicationTitleLocator = (applicationNumber: number): Locator => {
    return this.$applicationPanelLocator(applicationNumber).locator('dl[class="complex-panel-title"]');
  };

  public $applicationDetailsLocator = (applicationNumber: number, label: ApplicationDetailsType): Locator => {
    return this.$applicationPanelLocator(applicationNumber)
      .locator('tr[class*="complex-panel-simple-field"] th')
      .getByText(label, { exact: true });
  };

  public $applicationDetailsValueLocator(applicationNumber: number, label: ApplicationDetailsType): Locator {
    return this.$applicationPanelLocator(applicationNumber)
      .locator('tr[class*="complex-panel-simple-field"]')
      .filter({ has: this.page.locator('th').getByText(label, { exact: true }) })
      .locator(':scope > td');
  }

  public readonly $interactive = {
    decideAnApplicationLink: this.page.locator('#decideAnApplicationLink').getByRole('link', { name: 'Decide an application', exact: true }),
  } as const satisfies Record<string, Locator>;

  public readonly $static = {
    applicationLabel: this.page.locator('#case-viewer-field-label--makeAnApplications'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedTab({
      urlPath: 'Applications',
      tabName: 'Applications',
    });
  }
}
