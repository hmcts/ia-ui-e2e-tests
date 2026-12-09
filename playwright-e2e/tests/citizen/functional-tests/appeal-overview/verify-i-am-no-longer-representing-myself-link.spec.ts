import { test, expect } from '../../../../fixtures.js';

test.describe(
  'The purpose of this test is to verify (I am no longer representing myself) the link is functional and correct page contents are displayed',
  { tag: ['@functional'] },
  () => {
    test('Verify citizen user is able to select link for I am no longer representing myself and verify page contents', async ({
      cui_apiClient,
      citizenUser,
      cui_login,
      cui_pages,
      exui_caseOfficerApiClient,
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

      await test.step('Navigate to citizen UI and login', async () => {
        await cui_login({ email: citizenUser.email, password: citizenUser.password });
      });

      const applicantName = `${appealDetails.applicantDetails.givenNames.join(' ')} ${appealDetails.applicantDetails.familyName}`;

      await test.step('View the appeal and select I am no longer representing myself link', async () => {
        await cui_pages.caseList.viewExistingApplication({ searchTerm: applicantName });
        await cui_pages.appealOverview.verifyUserIsOnPage();
        await cui_pages.appealOverview.navigationClick(cui_pages.appealOverview.$interactive.iAmNoLongerRepresentingMyselfLink);
      });

      await test.step('Verify change representation page content is correct', async () => {
        const caseId = await exui_caseOfficerApiClient.fetchCaseId({ homeOfficeReferenceNumber: appealDetails.homeOfficeReference.toString() });
        const formattedCaseId = caseId.replace(/(.{4})/g, '$1-').slice(0, -1);
        const formattedApplicantDOB = new Date(
          `${appealDetails.applicantDetails.dob.year}-${appealDetails.applicantDetails.dob.month}-${appealDetails.applicantDetails.dob.day}`,
        ).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

        await cui_pages.changeRepresentation.verifyUserIsOnPage();

        await Promise.all([
          expect(cui_pages.changeRepresentation.$static.hiredLegalRepText).toBeVisible(),
          expect(cui_pages.changeRepresentation.$static.hiredLegalRepText).toHaveText(
            'If you have hired a legal representative to take on your appeal, you will need to give them some information so they can access your case.',
          ),

          expect(cui_pages.changeRepresentation.$static.legalRepAccessDetailsBulletPoint).toHaveCount(3),
          expect(cui_pages.changeRepresentation.$static.legalRepAccessDetailsBulletPoint.nth(0)).toHaveText(
            `Online case reference number: ${formattedCaseId}`,
          ),
          expect(cui_pages.changeRepresentation.$static.legalRepAccessDetailsBulletPoint.nth(0)).toBeVisible(),
          expect(cui_pages.changeRepresentation.$static.legalRepAccessDetailsBulletPoint.nth(1)).toHaveText(`Name: ${applicantName}`),
          expect(cui_pages.changeRepresentation.$static.legalRepAccessDetailsBulletPoint.nth(1)).toBeVisible(),
          expect(cui_pages.changeRepresentation.$static.legalRepAccessDetailsBulletPoint.nth(2)).toBeVisible(),
          expect(cui_pages.changeRepresentation.$static.legalRepAccessDetailsBulletPoint.nth(2)).toHaveText(
            `Date of birth: ${formattedApplicantDOB}`,
          ),

          expect(cui_pages.changeRepresentation.$static.giveYourLegalRepText).toBeVisible(),
          expect(cui_pages.changeRepresentation.$static.giveYourLegalRepText).toHaveText('Give your legal representative the following information:'),

          expect(cui_pages.changeRepresentation.$static.legalRepWillUseThisInformationText).toBeVisible(),
          expect(cui_pages.changeRepresentation.$static.legalRepWillUseThisInformationText).toHaveText(
            'Your legal representative will use this information to tell the Tribunal that they are now appealing on your behalf and get access to your case.',
          ),

          expect(cui_pages.changeRepresentation.$static.downloadDocumentHeading).toBeVisible(),

          expect(cui_pages.changeRepresentation.$static.clickTheDownloadButtonText).toBeVisible(),
          expect(cui_pages.changeRepresentation.$static.clickTheDownloadButtonText).toHaveText(
            'Click the download button to save a document that you can email or post to your legal representative. The document includes all the information your legal representative will need to access your case.',
          ),

          expect(cui_pages.changeRepresentation.$interactive.documentDownloadButton).toBeVisible(),
          expect(cui_pages.changeRepresentation.$interactive.contactUsForHelpDetails).toBeVisible(),
        ]);
      });
    });
  },
);
