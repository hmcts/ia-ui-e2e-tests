import { test, expect } from '../../../fixtures.js';
import { config } from '../../../utils/config.utils.js';

test.describe(
  'The purpose of this test is to ensure legal rep can submit notice of change and update representative details',
  { tag: ['@functional'] },
  () => {
    test.use({ storageState: config.exuiUsers.legalRepUser.sessionFile });

    test('Verify legal rep can submit notice of change and update representative details', async ({
      cui_apiClient,
      citizenUser,
      cui_login,
      cui_pages,
      newBrowserContextAndPage,
      exui_pages,
      exui_caseOfficerApiClient,
    }) => {
      const appealDetails = await test.step('Submit an appeal via citizen api', async () => {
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

      const caseId = await exui_caseOfficerApiClient.fetchCaseId({ homeOfficeReferenceNumber: appealDetails.homeOfficeReference.toString() });

      await test.step('Legal Rep: Complete notice of change and navigate to the case overview page', async () => {
        await exui_pages.caseList.goTo();
        await exui_pages.caseList.navigationClick(exui_pages.caseList.$headerComponent.noticeOfChangeLink);

        await exui_pages.nocCaseReference.verifyUserIsOnPage();
        await exui_pages.nocCaseReference.verifyAllTextOnPage();
        await exui_pages.nocCaseReference.completePageAndContinue({
          caseId: caseId,
        });

        await exui_pages.nocClientDetails.verifyUserIsOnPage();
        await exui_pages.nocClientDetails.verifyAllTextOnPage();
        await exui_pages.nocClientDetails.completePageAndContinue({
          firstName: appealDetails.applicantDetails.givenNames.join(' '),
          lastName: appealDetails.applicantDetails.familyName,
        });

        await exui_pages.nocCheckAndSubmit.verifyUserIsOnPage();
        await Promise.all([
          expect(exui_pages.nocCheckAndSubmit.$questionValueLocator('Request')).toHaveText('Notice of change'),
          expect(exui_pages.nocCheckAndSubmit.$questionValueLocator('Case number')).toHaveText(caseId),
          expect(exui_pages.nocCheckAndSubmit.$questionValueLocator('First Name')).toHaveText(appealDetails.applicantDetails.givenNames.join(' ')),
          expect(exui_pages.nocCheckAndSubmit.$questionValueLocator('Last Name')).toHaveText(appealDetails.applicantDetails.familyName),
        ]);
        await exui_pages.nocCheckAndSubmit.submitNoticeOfChange();

        await exui_pages.nocSubmitSuccess.verifyUserIsOnPage();
        const formattedCaseId = caseId.replace(/(.{4})/g, '$1-').slice(0, -1);
        await exui_pages.nocSubmitSuccess.verifyAllTextOnPage({
          caseID: formattedCaseId,
        });

        await exui_pages.nocSubmitSuccess.clickViewThisCaseLink();

        await exui_pages.caseOverview.verifyUserIsOnPage({});
      });

      await test.step('Legal Rep: Verify the Do this now banner is displayed and legal rep details are not yet shown on the case overview page', async () => {
        await Promise.all([
          expect(exui_pages.caseOverview.$static.doThisNowUpdateLegalRepDetailsBanner).toBeVisible(),
          expect(exui_pages.caseOverview.$static.legalRepresentativeHeading).toBeHidden(),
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
        await exui_pages.caseOverview.selectEventFromDropdown({ eventToSelect: 'Update representative details' });

        await exui_pages.updateRepresentativeDetails.verifyUserIsOnPage();
        await exui_pages.updateRepresentativeDetails.verifyAllTextOnPage();
        await exui_pages.updateRepresentativeDetails.completePageAndContinue(legalRepDetails);

        await exui_pages.updateRepresentativeDetailsSubmit.verifyUserIsOnPage();
        await Promise.all([
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionLocator('Company')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Company')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Company')).toHaveText(legalRepDetails.company),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionLocator('Given names')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Given names')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Given names')).toHaveText(legalRepDetails.givenNames),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionLocator('Family name')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Family name')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Family name')).toHaveText(legalRepDetails.familyName),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionLocator('Email')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Email')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Email')).toHaveText(legalRepDetails.emailAddress),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionLocator('Contact number')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Contact number')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Contact number')).toHaveText(legalRepDetails.contactNumber),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionLocator('Own reference')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Own reference')).toBeVisible(),
          expect(exui_pages.updateRepresentativeDetailsSubmit.$questionValueLocator('Own reference')).toHaveText(legalRepDetails.ownReference),
        ]);
        await exui_pages.updateRepresentativeDetailsSubmit.submitUpdate();

        await exui_pages.updateRepresentativeDetailsConfirm.verifyUserIsOnPage();
        await exui_pages.updateRepresentativeDetailsConfirm.verifyAllTextOnPage();
        await exui_pages.updateRepresentativeDetailsConfirm.returnToCaseDetails();

        await exui_pages.caseOverview.verifyUserIsOnPage({});
        await exui_pages.caseOverview.verifyAlertMessageAfterSubmittingEvent({ eventSubmitted: 'Update representative details' });
      });

      await test.step('Legal Rep: Verify the updated legal rep details are displayed and the Do this now banner is removed from the case overview page', async () => {
        await Promise.all([
          expect(exui_pages.caseOverview.$static.doThisNowUpdateLegalRepDetailsBanner).toBeHidden(),
          expect(exui_pages.caseOverview.$static.legalRepresentativeHeading).toBeVisible(),
          expect(exui_pages.caseOverview.$caseOverviewDetailsLocator('Company')).toBeVisible(),
          expect(exui_pages.caseOverview.$caseOverviewDetailsValueLocator('Company')).toBeVisible(),
          expect(exui_pages.caseOverview.$caseOverviewDetailsValueLocator('Company')).toHaveText(legalRepDetails.company),
          expect(exui_pages.caseOverview.$caseOverviewDetailsLocator('Email')).toBeVisible(),
          expect(exui_pages.caseOverview.$caseOverviewDetailsValueLocator('Email')).toBeVisible(),
          expect(exui_pages.caseOverview.$caseOverviewDetailsValueLocator('Email')).toHaveText(legalRepDetails.emailAddress),
          expect(exui_pages.caseOverview.$caseOverviewDetailsLocator('Legal representative reference')).toBeVisible(),
          expect(exui_pages.caseOverview.$caseOverviewDetailsValueLocator('Legal representative reference')).toBeVisible(),
          expect(exui_pages.caseOverview.$caseOverviewDetailsValueLocator('Legal representative reference')).toHaveText(legalRepDetails.ownReference),
        ]);
      });

      await test.step('Verify citizen user no longer has access to view their appeal in citizen ui', async () => {
        const citizenBrowser = await newBrowserContextAndPage({ user: 'citizen' });
        await cui_login({ email: citizenUser.email, password: citizenUser.password, pageContext: citizenBrowser });

        const citizenPage = await cui_pages.newPageContext({ pageContext: citizenBrowser });
        await citizenPage.caseList.verifyNoAppealsTextOnPage();
      });
    });
  },
);
