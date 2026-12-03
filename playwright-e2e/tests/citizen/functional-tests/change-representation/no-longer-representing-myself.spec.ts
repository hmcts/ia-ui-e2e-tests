import { test, expect } from '../../../../fixtures.js';
import { config } from '../../../../utils/config.utils.js';

test.describe('Set of tests to verify a citizen can view how to hand their appeal to a legal representative', { tag: ['@functional'] }, () => {
  test('Verify change representation page displays the details a legal representative needs to access the case', async ({
    cui_apiClient,
    citizenUser,
    cui_login,
    cui_pages,
    newBrowserContextAndPage,
    exui_pages,
  }) => {
    const appealDetails = await test.step('Submit an appeal via api', async () => {
      return await cui_apiClient.completeAndSubmitNewAppealJourneyViaApi({
        isUserInTheUk: 'Yes',
        appealType: 'Protection',
        isApplicantStateless: false,
        isApplicationInTime: true,
        nationality: 'Sri Lankan',
        payForAppealNowOrLater: 'payNow',
        hasApplicantReceivedADeportationOrder: 'No',
        sponsorDetails: {
          doesApplicantHaveASponsor: 'No',
          doesApplicantHaveANonLegalRepSponsor: 'No',
        },
        decisionWithOrWithoutHearing: 'decisionWithoutHearing',
        whetherApplicantHasToPayAFee: 'None of these statements apply to me',
        appealSubmissionType: 'Pay Appeal',
      });
    });

    const applicantName = `${appealDetails.applicantDetails.givenNames.join(' ')} ${appealDetails.applicantDetails.familyName}`;

    await test.step('Navigate to citizen UI and login', async () => {
      await cui_login({ email: citizenUser.email, password: citizenUser.password });
    });

    await test.step('Open the appeal and select I am no longer representing myself', async () => {
      await cui_pages.caseList.viewExistingApplication({ searchTerm: applicantName });
      await cui_pages.appealOverview.verifyUserIsOnPage();
      await cui_pages.appealOverview.navigationClick(cui_pages.appealOverview.$interactive.iAmNoLongerRepresentingMyselfLink);
    });

    const legalRepAccessDetails = await test.step('Verify change representation page content and capture legal representative access details', async () => {
      await cui_pages.changeRepresentation.verifyUserIsOnPage();
      await cui_pages.changeRepresentation.verifyAllTextOnPage();
      await cui_pages.changeRepresentation.verifyLegalRepAccessDetails({ applicantName });

      return await cui_pages.changeRepresentation.getLegalRepAccessDetails();
    });

    const legalRepExuiPages = await test.step('Legal Rep: Complete notice of change and navigate to the case overview page', async () => {
      const legalRepNewBrowserContextAndPage = await newBrowserContextAndPage({ user: 'legalRepUser' });
      const legalRepExuiPages = await exui_pages.newPageContext({ pageContext: legalRepNewBrowserContextAndPage });

      await legalRepExuiPages.caseList.goTo();
      await legalRepExuiPages.caseList.navigationClick(legalRepExuiPages.caseList.$headerComponent.noticeOfChangeLink);

      await legalRepExuiPages.nocCaseReference.verifyUserIsOnPage();
      await legalRepExuiPages.nocCaseReference.verifyAllTextOnPage();
      await legalRepExuiPages.nocCaseReference.completePageAndContinue({
        onlineCaseReferenceNumber: legalRepAccessDetails.onlineCaseReferenceNumber,
      });

      await legalRepExuiPages.nocClientDetails.verifyUserIsOnPage();
      await legalRepExuiPages.nocClientDetails.verifyAllTextOnPage();
      await legalRepExuiPages.nocClientDetails.completePageAndContinue({
        firstName: appealDetails.applicantDetails.givenNames.join(' '),
        lastName: appealDetails.applicantDetails.familyName,
      });

      await legalRepExuiPages.nocCheckAndSubmit.verifyUserIsOnPage();
      await Promise.all([
        expect(legalRepExuiPages.nocCheckAndSubmit.$questionValueLocator('Request')).toHaveText('Notice of change'),
        expect(legalRepExuiPages.nocCheckAndSubmit.$questionValueLocator('Case number')).toHaveText(
          legalRepAccessDetails.onlineCaseReferenceNumber.replaceAll('-', ''),
        ),
        expect(legalRepExuiPages.nocCheckAndSubmit.$questionValueLocator('First Name')).toHaveText(
          appealDetails.applicantDetails.givenNames.join(' '),
        ),
        expect(legalRepExuiPages.nocCheckAndSubmit.$questionValueLocator('Last Name')).toHaveText(appealDetails.applicantDetails.familyName),
      ]);
      await legalRepExuiPages.nocCheckAndSubmit.submitNoticeOfChange();

      await legalRepExuiPages.nocSubmitSuccess.verifyUserIsOnPage();
      await legalRepExuiPages.nocSubmitSuccess.verifyAllTextOnPage({
        onlineCaseReferenceNumber: legalRepAccessDetails.onlineCaseReferenceNumber,
      });

      await legalRepExuiPages.nocSubmitSuccess.clickViewThisCaseLink();

      await legalRepExuiPages.caseOverview.verifyUserIsOnPage({});
      await expect(legalRepExuiPages.caseOverview.page).toHaveURL(new RegExp(legalRepAccessDetails.onlineCaseReferenceNumber.replaceAll('-', '')));

      return legalRepExuiPages;
    });

    await test.step('Legal Rep: Verify the Do this now banner is displayed and legal rep details are not yet shown on the case overview page', async () => {
      await Promise.all([
        expect(legalRepExuiPages.caseOverview.$static.doThisNowUpdateLegalRepDetailsBanner).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepresentativeHeading).toBeHidden(),
      ]);
    });

    const legalRepDetails = {
      company: 'Test Legal Rep Organisation',
      givenNames: 'John',
      familyName: 'Smith',
      emailAddress: config.exuiUsers.legalRepUser.username,
      contactNumber: '07333333333',
      ownReference: 'Test Legal Rep Reference Number',
    };

    await test.step('Legal Rep: Select Update representative details from next steps dropdown and submit event', async () => {
      await legalRepExuiPages.caseOverview.selectEventFromDropdown({ eventToSelect: 'Update representative details' });

      await legalRepExuiPages.updateRepresentativeDetails.verifyUserIsOnPage();
      await legalRepExuiPages.updateRepresentativeDetails.verifyAllTextOnPage();
      await legalRepExuiPages.updateRepresentativeDetails.completePageAndContinue(legalRepDetails);

      await legalRepExuiPages.updateRepresentativeDetailsSubmit.verifyUserIsOnPage();
      await Promise.all([
        expect(legalRepExuiPages.updateRepresentativeDetailsSubmit.$questionValueLocator('Company')).toHaveText(legalRepDetails.company),
        expect(legalRepExuiPages.updateRepresentativeDetailsSubmit.$questionValueLocator('Given names')).toHaveText(legalRepDetails.givenNames),
        expect(legalRepExuiPages.updateRepresentativeDetailsSubmit.$questionValueLocator('Family name')).toHaveText(legalRepDetails.familyName),
        expect(legalRepExuiPages.updateRepresentativeDetailsSubmit.$questionValueLocator('Email')).toHaveText(legalRepDetails.emailAddress),
        expect(legalRepExuiPages.updateRepresentativeDetailsSubmit.$questionValueLocator('Contact number')).toHaveText(legalRepDetails.contactNumber),
        expect(legalRepExuiPages.updateRepresentativeDetailsSubmit.$questionValueLocator('Own reference')).toHaveText(legalRepDetails.ownReference),
      ]);
      await legalRepExuiPages.updateRepresentativeDetailsSubmit.submitUpdate();

      await legalRepExuiPages.updateRepresentativeDetailsConfirm.verifyUserIsOnPage();
      await legalRepExuiPages.updateRepresentativeDetailsConfirm.verifyAllTextOnPage();
      await legalRepExuiPages.updateRepresentativeDetailsConfirm.returnToCaseDetails();

      await legalRepExuiPages.caseOverview.verifyUserIsOnPage({});
      await legalRepExuiPages.caseOverview.verifyAlertMessageAfterSubmittingEvent({ eventSubmitted: 'Update representative details' });
    });

    await test.step('Legal Rep: Verify the updated legal rep details are displayed and the Do this now banner is removed from the case overview page', async () => {
      await Promise.all([
        expect(legalRepExuiPages.caseOverview.$static.doThisNowUpdateLegalRepDetailsBanner).toBeHidden(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepresentativeHeading).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepCompanyLabel).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepCompanyLabel).toHaveText('Company'),
        expect(legalRepExuiPages.caseOverview.$static.legalRepCompanyValue).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepCompanyValue).toHaveText(legalRepDetails.company),
        expect(legalRepExuiPages.caseOverview.$static.legalRepEmailLabel).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepEmailLabel).toHaveText('Email'),
        expect(legalRepExuiPages.caseOverview.$static.legalRepEmailValue).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepEmailValue).toHaveText(legalRepDetails.emailAddress),
        expect(legalRepExuiPages.caseOverview.$static.legalRepReferenceLabel).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepReferenceLabel).toHaveText('Legal representative reference'),
        expect(legalRepExuiPages.caseOverview.$static.legalRepReferenceValue).toBeVisible(),
        expect(legalRepExuiPages.caseOverview.$static.legalRepReferenceValue).toHaveText(legalRepDetails.ownReference),
      ]);
    });
  });
});
