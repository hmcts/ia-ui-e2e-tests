import { test, expect } from '../../../fixtures.js';
import { config } from '../../../utils/config.utils.js';

test.describe(
  'The purpose of this test is to ensure a legal officer can grant a citizen application to withdraw their appeal',
  { tag: ['@functional'] },
  () => {
    test.use({ storageState: config.exuiUsers.caseOfficer.sessionFile });

    test('Verify legal officer can grant a citizen application to withdraw their appeal', async ({
      cui_apiClient,
      citizenUser,
      cui_login,
      cui_pages,
      newBrowserContextAndPage,
      exui_pages,
      exui_caseOfficerApiClient,
      dataUtils,
    }) => {
      const reasonForWithdrawal = 'I no longer wish to continue with my appeal';
      const supportingEvidenceFileName = 'Provide_Supporting_Evidence_For_Withdraw.txt';
      const reasonsForDecision = 'The appellant has provided a valid reason to withdraw their appeal';
      const confirmationText = 'The application decision has been recorded and is now available in the applications tab. You must now end the appeal';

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
      const applicantName = `${appealDetails.applicantDetails.givenNames.join(' ')} ${appealDetails.applicantDetails.familyName}`;

      const citizenBrowser = await newBrowserContextAndPage({ user: 'citizen' });
      const citizenPages = await cui_pages.newPageContext({ pageContext: citizenBrowser });

      await test.step('Citizen: Send a request to withdraw the appeal', async () => {
        await cui_login({ email: citizenUser.email, password: citizenUser.password, pageContext: citizenBrowser });

        await citizenPages.caseList.viewExistingApplication({ searchTerm: applicantName });
        await citizenPages.appealOverview.verifyUserIsOnPage();
        await citizenPages.appealOverview.navigationClick(citizenPages.appealOverview.$interactive.withdrawMyAppealLink);

        await citizenPages.askWithdraw.verifyUserIsOnPage();
        await citizenPages.askWithdraw.completePageAndContinue({ reasonForWithdrawal: reasonForWithdrawal });

        await citizenPages.supportingEvidenceWithdraw.verifyUserIsOnPage();
        await citizenPages.supportingEvidenceWithdraw.completePageAndContinue({ doYouWishToProvideSupportingEvidence: 'Yes' });

        await citizenPages.provideSupportingEvidenceWithdraw.verifyUserIsOnPage();
        await citizenPages.provideSupportingEvidenceWithdraw.completePageAndContinue({ nameOfFileToUpload: supportingEvidenceFileName });

        await citizenPages.checkAnswerWithdraw.verifyUserIsOnPage();
        await citizenPages.checkAnswerWithdraw.confirmAndSend();

        await citizenPages.requestSent.verifyUserIsOnPage();
      });

      const formattedTodaysDateShort = (await dataUtils.getDateFromToday({ formattingOptions: { day: 'numeric', month: 'short', year: 'numeric' } }))
        .formattedDate;

      await test.step('Legal Officer: Verify the pending withdraw application on the applications tab', async () => {
        await exui_pages.caseOverview.goTo({ caseId: caseId });
        await exui_pages.caseOverview.navigateToTab({ tabToSelect: 'Applications' });
        await exui_pages.applicationsTab.verifyUserIsOnPage();

        await Promise.all([
          expect(exui_pages.applicationsTab.$interactive.decideAnApplicationLink).toBeVisible(),
          expect(exui_pages.applicationsTab.$applicationTitleLocator(1)).toHaveText('Application 1'),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Applicant')).toHaveText('Appellant'),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Type of application')).toHaveText('Withdraw'),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Application details')).toHaveText(reasonForWithdrawal),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Documents supporting application')).toHaveText(
            supportingEvidenceFileName,
          ),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Date application was made')).toHaveText(formattedTodaysDateShort),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Decision')).toHaveText('Pending'),
        ]);
      });

      await test.step('Legal Officer: Select Decide an application from next steps dropdown and grant the application', async () => {
        await exui_pages.caseOverview.selectEventFromDropdown({ eventToSelect: 'Decide an application' });

        await exui_pages.decideAnApplicationSelectApplication.verifyUserIsOnPage();
        await exui_pages.decideAnApplicationSelectApplication.verifyAllTextOnPage();
        await exui_pages.decideAnApplicationSelectApplication.completePageAndContinue({ application: 'Appellant : Application 1' });

        await exui_pages.decideAnApplication.verifyUserIsOnPage();
        await exui_pages.decideAnApplication.verifyAllTextOnPage();
        await Promise.all([
          expect(exui_pages.decideAnApplication.$static.applicationHeading).toHaveText('Appellant : Application 1'),
          expect(exui_pages.decideAnApplication.$applicationSummaryValueLocator('Type of application')).toHaveText('Withdraw'),
          expect(exui_pages.decideAnApplication.$applicationSummaryValueLocator('Application details')).toHaveText(reasonForWithdrawal),
          expect(exui_pages.decideAnApplication.$applicationSummaryValueLocator('Documents supporting application')).toHaveText(
            supportingEvidenceFileName,
          ),
          expect(exui_pages.decideAnApplication.$applicationSummaryValueLocator('Date application was made')).toHaveText(formattedTodaysDateShort),
        ]);
        await exui_pages.decideAnApplication.completePageAndContinue({
          decision: 'Granted',
          reasonsForDecision: reasonsForDecision,
        });

        await exui_pages.decideAnApplicationSubmit.verifyUserIsOnPage();
        await Promise.all([
          expect(exui_pages.decideAnApplicationSubmit.$questionValueLocator('Application')).toHaveText('Appellant : Application 1'),
          expect(exui_pages.decideAnApplicationSubmit.$changeAnswerToQuestionLocator('Application')).toBeVisible(),
          expect(exui_pages.decideAnApplicationSubmit.$questionValueLocator('Decision')).toHaveText('Application granted'),
          expect(exui_pages.decideAnApplicationSubmit.$changeAnswerToQuestionLocator('Decision')).toBeVisible(),
          expect(exui_pages.decideAnApplicationSubmit.$questionValueLocator('Reasons for decision')).toHaveText(reasonsForDecision),
          expect(exui_pages.decideAnApplicationSubmit.$changeAnswerToQuestionLocator('Reasons for decision')).toBeVisible(),
        ]);
        await exui_pages.decideAnApplicationSubmit.recordDecision();

        await exui_pages.decideAnApplicationConfirm.verifyUserIsOnPage();
        await exui_pages.decideAnApplicationConfirm.verifyAllTextOnPage();
        await expect(exui_pages.decideAnApplicationConfirm.$static.whatHappensNextParagraph1).toHaveText(confirmationText);
        await expect(exui_pages.decideAnApplicationConfirm.$interactive.endTheAppealLink).toHaveAttribute(
          'href',
          `/case/IA/Asylum/${caseId}/trigger/endAppeal`,
        );
        await exui_pages.decideAnApplicationConfirm.returnToCaseDetails();

        await exui_pages.caseOverview.verifyUserIsOnPage({});
      });

      await test.step('Legal Officer: Verify the withdraw application has been granted on the applications tab', async () => {
        await exui_pages.caseOverview.navigateToTab({ tabToSelect: 'Applications' });
        await exui_pages.applicationsTab.verifyUserIsOnPage();

        await Promise.all([
          expect(exui_pages.applicationsTab.$interactive.decideAnApplicationLink).toBeHidden(),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Type of application')).toHaveText('Withdraw'),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Decision')).toHaveText('Granted'),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Reasons for decision')).toHaveText(reasonsForDecision),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Date of decision')).toHaveText(formattedTodaysDateShort),
          expect(exui_pages.applicationsTab.$applicationDetailsValueLocator(1, 'Decision maker')).toHaveText('Legal Officer'),
        ]);
      });

      await test.step('Citizen: Verify the granted request is shown in the appeal argument section of appeal overview page', async () => {
        const formattedTodaysDate = (await dataUtils.getDateFromToday({ formattingOptions: { day: '2-digit', month: 'long', year: 'numeric' } }))
          .formattedDate;

        await citizenPages.requestSent.seeYourAppealProgress();
        await citizenPages.appealOverview.verifyUserIsOnPage();
        await citizenPages.appealOverview.navigationClick(citizenPages.appealOverview.$headerComponent.viewAppealsLink);
        await citizenPages.caseList.verifyUserIsOnPage();
        await citizenPages.caseList.viewExistingApplication({ searchTerm: applicantName });
        await citizenPages.appealOverview.verifyUserIsOnPage();
        await expect(citizenPages.appealOverview.$static.yourAppealArgumentTimeLine).toBeVisible();
        await expect(citizenPages.appealOverview.$static.yourAppealArgumentTimeLine).toContainText(
          `${formattedTodaysDate} - Your request was granted.
          What the Tribunal said
          Reason for decision
          ${formattedTodaysDate} - You sent the Tribunal a request.
          What you sent
          Your request`,
          { useInnerText: true },
        );
      });
    });
  },
);
