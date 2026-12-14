import { test, expect } from '../../../../fixtures.js';

test.describe(
  'The purpose of this test is to verify the (Withdraw my appeal) link is functional and the citizen can send a request to withdraw their appeal, which is then actioned in ExUI by a legal officer or judge',
  { tag: ['@functional'] },
  () => {
    test('Verify citizen user is able to send a request to withdraw their appeal with supporting evidence', async ({
      cui_apiClient,
      citizenUser,
      cui_login,
      cui_pages,
      dataUtils,
    }) => {
      const reasonForWithdrawal = 'I no longer wish to continue with my appeal';
      const supportingEvidenceFileName = 'Provide_Supporting_Evidence_For_Withdraw.txt';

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

      await test.step('Navigate to citizen UI and login', async () => {
        await cui_login({ email: citizenUser.email, password: citizenUser.password });
      });

      const applicantName = `${appealDetails.applicantDetails.givenNames.join(' ')} ${appealDetails.applicantDetails.familyName}`;

      await test.step('View the appeal and select Withdraw my appeal link', async () => {
        await cui_pages.caseList.viewExistingApplication({ searchTerm: applicantName });
        await cui_pages.appealOverview.verifyUserIsOnPage();
        await cui_pages.appealOverview.navigationClick(cui_pages.appealOverview.$interactive.withdrawMyAppealLink);
      });

      await test.step('Complete ask to withdraw the appeal page', async () => {
        await cui_pages.askWithdraw.verifyUserIsOnPage();
        await cui_pages.askWithdraw.verifyAllTextOnPage();
        await cui_pages.askWithdraw.completePageAndContinue({ reasonForWithdrawal: reasonForWithdrawal });
      });

      await test.step('Select to provide supporting evidence and upload a file', async () => {
        await cui_pages.supportingEvidenceWithdraw.verifyUserIsOnPage();
        await cui_pages.supportingEvidenceWithdraw.completePageAndContinue({ doYouWishToProvideSupportingEvidence: 'Yes' });

        await cui_pages.provideSupportingEvidenceWithdraw.verifyUserIsOnPage();
        await cui_pages.provideSupportingEvidenceWithdraw.verifyAllTextOnPage();
        await cui_pages.provideSupportingEvidenceWithdraw.completePageAndContinue({ nameOfFileToUpload: supportingEvidenceFileName });
      });

      await test.step('Verify answers on check your answer page and confirm and send', async () => {
        await cui_pages.checkAnswerWithdraw.verifyUserIsOnPage();

        await Promise.all([
          expect(cui_pages.checkAnswerWithdraw.$questionValueLocator('Question')).toHaveText('Why do you want to withdraw the appeal?'),
          expect(cui_pages.checkAnswerWithdraw.$questionValueLocator('Answer')).toHaveText(reasonForWithdrawal),
          expect(cui_pages.checkAnswerWithdraw.$changeAnswerToQuestionLocator('Answer')).toBeVisible(),
          expect(cui_pages.checkAnswerWithdraw.$questionValueLocator('Supporting evidence')).toHaveText(supportingEvidenceFileName),
          expect(cui_pages.checkAnswerWithdraw.$changeAnswerToQuestionLocator('Supporting evidence')).toBeVisible(),
        ]);

        await cui_pages.checkAnswerWithdraw.confirmAndSend();
      });

      await test.step('Verify request sent page and return to appeal overview', async () => {
        await cui_pages.requestSent.verifyUserIsOnPage();
        await cui_pages.requestSent.verifyAllTextOnPage();
        await cui_pages.requestSent.seeYourAppealProgress();
      });

      await test.step('Verify the withdraw request is shown in the appeal argument section of appeal overview page', async () => {
        const formattedTodaysDate = (await dataUtils.getDateFromToday({ formattingOptions: { day: '2-digit', month: 'long', year: 'numeric' } }))
          .formattedDate;

        await cui_pages.appealOverview.verifyUserIsOnPage();
        await expect(cui_pages.appealOverview.$static.yourAppealArgumentTimeLine).toBeVisible();
        await expect(cui_pages.appealOverview.$static.yourAppealArgumentTimeLine).toHaveText(
          `${formattedTodaysDate} - You sent the Tribunal a request.
          What you sent
          Your request
          ${formattedTodaysDate} - You paid for your appeal
          What you sent
          Your appeal details`,
          { useInnerText: true },
        );
      });
    });
  },
);
