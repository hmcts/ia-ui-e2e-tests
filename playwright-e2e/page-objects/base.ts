import { Page, expect, Locator } from '@playwright/test';

// A base page inherited by pages & components
// can contain any additional config needed + instantiated page object
export abstract class Base {
  constructor(public readonly page: Page) {}

  /**
   * Clicks on the specified element and waits for navigation to complete.
   * Verfies the current url has changed after clicking the element.
   * If the next page has the same URL as the current page, provide a unique locator for the current page
   * to ensure the page has changed before proceeding.
   * @param elementToClickOn The element to click on.
   * @param currentPageUniqueIdentifier (optional) A locator unique to the current page, used to verify the page has changed.
   */
  public async navigationClick(elementToClickOn: Locator, currentPageUniqueIdentifier?: Locator): Promise<void> {
    const URLBeforeClick = this.page.url();
    await expect(elementToClickOn).toBeVisible();
    await expect(elementToClickOn).toBeEnabled();

    await expect(async () => {
      if ((await elementToClickOn.isVisible()) && (await elementToClickOn.isEnabled())) {
        await elementToClickOn.click();
      }

      if (currentPageUniqueIdentifier) {
        await expect(currentPageUniqueIdentifier).not.toBeVisible({ timeout: 5_000 });
      } else {
        await expect(this.page, {
          message: `Verify URL (${URLBeforeClick}) has changed after clicking element (${elementToClickOn})`,
        }).not.toHaveURL(URLBeforeClick, { timeout: 5_000 });
      }
    }).toPass({ intervals: [1_000], timeout: 30_000 });
  }

  protected async verifyUserIsOnExpectedPage(options: { urlPath: string; pageHeading: Locator; timeout?: number }): Promise<void> {
    const timeout = options.timeout ?? 15_000;
    await Promise.all([
      expect(async () => {
        const currentURL = this.page.url();
        expect(currentURL.includes(options.urlPath), { message: `Verify page URL (${currentURL}) contains (${options.urlPath})` }).toBeTruthy();
      }).toPass({ intervals: [100], timeout: timeout }),

      expect(options.pageHeading, { message: `Verify page heading is visible: ${options.pageHeading}` }).toBeVisible({ timeout: timeout }),
    ]);
  }
}
