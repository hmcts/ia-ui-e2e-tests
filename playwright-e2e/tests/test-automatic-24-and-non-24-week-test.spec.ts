import { test } from '../fixtures.js';
import { config } from '../utils/index.js';
import { ExuiAppealType, RemissionTypeOption } from '../exui-event-types.js';

test.describe('Test spec to help with manual testing of 24 and non-24 week appeals', () => {
  test.use({ storageState: config.exuiUsers.legalRepUser.sessionFile });

  type StfAutomaticValidationTestData = {
    scenario: string;
    homeOfficeReferenceNumber: string;
    appellantTitle: string;
    appellantFirstName: string;
    appellantLastName: string;
    appeallantDateOfBirth: {
      day: number;
      month: number;
      year: number;
    };
    appealType: ExuiAppealType;
    is24Week: 'Yes' | 'No';
  };

  const stfAutomaticValidationTestData: StfAutomaticValidationTestData[] = [
    {
      scenario: 'Not 24 week - PA',
      homeOfficeReferenceNumber: '1212-0099-0461-9358',
      appellantTitle: 'Mr',
      appellantFirstName: 'VSAITest',
      appellantLastName: 'HMCTS',
      appeallantDateOfBirth: {
        day: 8,
        month: 9,
        year: 2000,
      },
      appealType: 'Refusal of protection claim',
      is24Week: 'No',
    },
    {
      scenario: 'Not 24 week - RP',
      homeOfficeReferenceNumber: '1212-0099-0461-9043',
      appellantTitle: 'Mr',
      appellantFirstName: 'PzyClCn',
      appellantLastName: 'KakPD',
      appeallantDateOfBirth: {
        day: 7,
        month: 5,
        year: 1977,
      },
      appealType: 'Revocation of a protection status',
      is24Week: 'No',
    },
    {
      scenario: 'Not 24 week - EA',
      homeOfficeReferenceNumber: '1212-0099-0461-9032',
      appellantTitle: 'Mr',
      appellantFirstName: 'KZDGM',
      appellantLastName: 'SaHqFTWp',
      appeallantDateOfBirth: {
        day: 28,
        month: 8,
        year: 1989,
      },
      appealType: 'Refusal of application under the EEA regulations',
      is24Week: 'No',
    },
    {
      scenario: 'Not 24 week - EUSS',
      homeOfficeReferenceNumber: '1212-0099-0461-9027',
      appellantTitle: 'Mr',
      appellantFirstName: 'WCvElTRi',
      appellantLastName: 'NWRdKcnTV',
      appeallantDateOfBirth: {
        day: 22,
        month: 8,
        year: 1977,
      },
      appealType: 'Refusal of application under the EU Settlement Scheme',
      is24Week: 'No',
    },
    /*     {
      scenario: 'Not 24 week - HU',
      homeOfficeReferenceNumber: '1212-0007-0002-5611/00',
      appellantTitle: 'Mr',
      appellantFirstName: 'GTFour',
      appellantLastName: 'HMCTS',
      appeallantDateOfBirth: {
        day: 4,
        month: 4,
        year: 1988,
      },
      appealType: 'Refusal of a human rights claim',
    },
    {
      scenario: 'Not 24 week - DC',
      homeOfficeReferenceNumber: '1212-0007-0002-5611/01',
      appellantTitle: 'Mr',
      appellantFirstName: 'GTFourChild',
      appellantLastName: 'HMCTS',
      appeallantDateOfBirth: {
        day: 1,
        month: 1,
        year: 2015,
      },
      appealType: 'Deprivation of citizenship',
    }, */
    {
      scenario: '24 week - PA',
      homeOfficeReferenceNumber: '1212-0099-0505-0388',
      appellantTitle: 'Mr',
      appellantFirstName: 'IDA',
      appellantLastName: 'DRAPER',
      appeallantDateOfBirth: {
        day: 18,
        month: 8,
        year: 1970,
      },
      appealType: 'Refusal of protection claim',
      is24Week: 'Yes',
    },
    {
      scenario: '24 week - RP',
      homeOfficeReferenceNumber: '1212-0099-0124-5381',
      appellantTitle: 'Mr',
      appellantFirstName: 'Claimcasefor',
      appellantLastName: 'Application Revocation of Deportation',
      appeallantDateOfBirth: {
        day: 4,
        month: 12,
        year: 1994,
      },
      appealType: 'Revocation of a protection status',
      is24Week: 'Yes',
    },
    {
      scenario: '24 week - EA',
      homeOfficeReferenceNumber: '3434-2103-8713-9661',
      appellantTitle: 'Mr',
      appellantFirstName: 'TEST PERU EN',
      appellantLastName: 'TIER SCHOLAR',
      appeallantDateOfBirth: {
        day: 11,
        month: 3,
        year: 1980,
      },
      appealType: 'Refusal of application under the EEA regulations',
      is24Week: 'Yes',
    },
    {
      scenario: '24 week - EUSS',
      homeOfficeReferenceNumber: '4747-1000-0128-2222',
      appellantTitle: 'Mr',
      appellantFirstName: 'Irwin',
      appellantLastName: 'King',
      appeallantDateOfBirth: {
        day: 25,
        month: 11,
        year: 1978,
      },
      appealType: 'Refusal of application under the EU Settlement Scheme',
      is24Week: 'Yes',
    },
    {
      scenario: '24 week - HU',
      homeOfficeReferenceNumber: '1212-0099-0083-0076',
      appellantTitle: 'Mr',
      appellantFirstName: 'FLR',
      appellantLastName: 'DL single',
      appeallantDateOfBirth: {
        day: 29,
        month: 12,
        year: 1989,
      },
      appealType: 'Refusal of a human rights claim',
      is24Week: 'Yes',
    },
    {
      scenario: '24 week - DC',
      homeOfficeReferenceNumber: '1212-0099-0503-7074',
      appellantTitle: 'Mr',
      appellantFirstName: 'Shawn',
      appellantLastName: 'Hughes',
      appeallantDateOfBirth: {
        day: 1,
        month: 11,
        year: 2014,
      },
      appealType: 'Deprivation of citizenship',
      is24Week: 'Yes',
    },
  ];

  stfAutomaticValidationTestData.forEach((testData) => {
    test(
      `STF Automatic Validation - ${testData.scenario}`,
      { tag: ['@WIP'] },
      async ({
        exui_legalRepApiClient,
        exui_caseOfficerApiClient,
        exui_homeOfficeUserApiClient,
        exui_adminOfficerApiClient,
        exui_judgeApiClient,
        exui_pages,
        dataUtils,
        newBrowserContextAndPage,
      }) => {
        const caseID = await test.step(`Creating and submit appeal for ${testData.scenario}`, async () => {
          let feeRemissionType: RemissionTypeOption | undefined;

          if (testData.appealType === 'Revocation of a protection status' || testData.appealType === 'Deprivation of citizenship') {
            feeRemissionType = undefined;
          } else {
            feeRemissionType = 'The appellant has applied for help with fees';
          }

          const caseID = await exui_legalRepApiClient.createAndSubmitAppealMasterApplication({
            appealType: testData.appealType,
            isAppellantInUk: 'Yes',
            appellantInUk: {
              isAppellantInDetention: 'No',
            },
            isAppellantStateless: 'Yes',
            doesApplicantHaveASponsor: 'No',
            hearingType: 'Decision with a hearing',
            isApplicationInTime: 'Yes',
            feeRemissionType: feeRemissionType,
            stfAutomaticValidation: {
              homeOfficeReferenceNumber: testData.homeOfficeReferenceNumber,
              appellantTitle: testData.appellantTitle,
              appellantFirstName: testData.appellantFirstName,
              appellantLastName: testData.appellantLastName,
              appeallantDateOfBirth: testData.appeallantDateOfBirth,
            },
          });

          console.log(`Case ID for ${testData.scenario}: ${caseID}`);
          return caseID;
        });

        if (testData.appealType !== 'Revocation of a protection status' && testData.appealType !== 'Deprivation of citizenship') {
          await exui_adminOfficerApiClient.submitRemissionDecisionEvent({
            caseId: caseID,
            decision: 'approved',
            amountRemitted: 144,
            amountLeftToPay: 0,
          });
        }

        const adminOfficerExuiPages = await test.step('Admin user: Lists case using next step dropdown', async () => {
          const adminOfficerNewBrowserContextAndPage = await newBrowserContextAndPage({ user: 'adminOfficer' });
          const adminOfficerExuiPages = await exui_pages.newPageContext({ pageContext: adminOfficerNewBrowserContextAndPage });

          await adminOfficerExuiPages.caseOverview.goTo({ caseId: caseID });
          await adminOfficerExuiPages.caseOverview.refreshPageUntilExpectedTextIsVisible({ expectedText: '24 Week STF', timeoutInSeconds: 180 });
          await adminOfficerExuiPages.caseOverview.page.waitForTimeout(5_000);

          return adminOfficerExuiPages;
        });

        await exui_caseOfficerApiClient.submitCompleteCaseReviewEvent({
          caseId: caseID,
        });

        const hearingDate = await dataUtils.getDateFromToday({ dayOffset: 1 });

        if (testData.is24Week === 'Yes') {
          await test.step('Admin user: Lists case using next step dropdown', async () => {
            await adminOfficerExuiPages.caseOverview.refreshPageUntilExpectedTextIsVisible({ expectedText: 'Schedule a 24 week hearing date' });

            await adminOfficerExuiPages.caseOverview.selectEventFromDropdown({ eventToSelect: 'List the case' });

            await adminOfficerExuiPages.listCase.verifyUserIsOnPage();
            await adminOfficerExuiPages.listCase.completePageAndContinue({
              listingLocation: 'Newport Tribunal Centre - Columbus House',
              remoteHearing: 'Yes',
              listingLengthHours: 0,
              listingLengthMinutes: 30,
              dateToSet: 'tomorrow',
              hourToSet: 13,
            });

            await adminOfficerExuiPages.listCaseRequirements24Week.verifyUserIsOnPage();
            await adminOfficerExuiPages.listCaseRequirements24Week.verifyAllTextOnPage();
            await adminOfficerExuiPages.listCaseRequirements24Week.completePageAndContinue();

            await adminOfficerExuiPages.listCaseSubmit.listCase();
            await adminOfficerExuiPages.listCaseConfirm.returnToCaseDetails();

            await adminOfficerExuiPages.caseOverview.verifyUserIsOnPage({});
            await adminOfficerExuiPages.caseOverview.verifyAlertMessageAfterSubmittingEvent({ eventSubmitted: 'List the case' });

            return adminOfficerExuiPages;
          });

          await exui_adminOfficerApiClient.submitRequestRespondentEvidenceEvent({
            caseId: caseID,
          });

          await exui_homeOfficeUserApiClient.submitUploadHomeOfficeBundleEvent({
            caseId: caseID,
            description: 'Upload Home Office bundle description',
          });

          await exui_caseOfficerApiClient.submitRequestCaseBuildingEvent({
            caseId: caseID,
          });

          await exui_legalRepApiClient.submitBuildYourCaseEvent({
            caseId: caseID,
            addAddtionalNewEvidence: 'No',
          });

          await exui_caseOfficerApiClient.submitRequestHearingRequirementsEvent({
            caseId: caseID,
          });

          await test.step('Legal rep: Submit hearing requirements', async () => {
            await exui_pages.caseOverview.goTo({ caseId: caseID });

            await exui_pages.caseOverview.selectEventFromDropdown({ eventToSelect: 'Submit hearing requirements' });

            await exui_pages.draftHearingRequirementsDraftHearingRequirements.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsDraftHearingRequirements.continueOntoNextPage();

            await exui_pages.draftHearingRequirementsAttendTheHearing.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsAttendTheHearing.completePageAndContinue({ appellantAttendingTheHearing: 'No' });

            await exui_pages.draftHearingRequirementsOralEvidence.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsOralEvidence.completePageAndContinue({ appellantGivingOralEvidence: 'No' });

            await exui_pages.draftHearingRequirementsIsWitnessesAttending.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsIsWitnessesAttending.completePageAndContinue({ witnessesAttending: 'No' });

            await exui_pages.draftHearingRequirementsIsEvidenceFromOutsideUkInCountry.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsIsEvidenceFromOutsideUkInCountry.completePageAndContinue({ evidenceFromOutsideUk: 'No' });

            await exui_pages.draftHearingRequirementsInterpreterNeeded.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsInterpreterNeeded.completePageAndContinue({ interpreterServicesNeeded: 'No' });

            await exui_pages.draftHearingRequirementsIsHearingRoomNeeded.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsIsHearingRoomNeeded.completePageAndContinue({ stepFreeAccessRequired: 'Yes' });

            await exui_pages.draftHearingRequirementsIsHearingLoopNeeded.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsIsHearingLoopNeeded.completePageAndContinue({ hearingLoopRequired: 'No' });

            await exui_pages.draftHearingRequirementsSubmitHearingRequirementsAdditionalRequests.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsSubmitHearingRequirementsAdditionalRequests.completePageAndContinue();

            await exui_pages.draftHearingRequirementsRemoteVideoCall.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsRemoteVideoCall.completePageAndContinue({
              remoteVideoCall: 'Yes',
              remoteVideoCallDescription: 'Test Remote Video Call details',
            });

            await exui_pages.draftHearingRequirementsPhysicalOrMentalHealthIssues.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsPhysicalOrMentalHealthIssues.completePageAndContinue({ healthConditionsPresent: 'No' });

            await exui_pages.draftHearingRequirementsPastExperiences.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsPastExperiences.completePageAndContinue({ pastExperiencesPresent: 'No' });

            await exui_pages.draftHearingRequirementsMultimediaEvidence.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsMultimediaEvidence.completePageAndContinue({ multimediaEvidence: 'No' });

            await exui_pages.draftHearingRequirementsSingleSexCourtRequired.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsSingleSexCourtRequired.completePageAndContinue({ singleSexCourtRequired: 'No' });

            await exui_pages.draftHearingRequirementsInCameraCourt.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsInCameraCourt.completePageAndContinue({ inCameraCourtRequired: 'No' });

            await exui_pages.hearingRequirementsAdditionalRequestsFinal.verifyUserIsOnPage();
            await exui_pages.hearingRequirementsAdditionalRequestsFinal.completePageAndContinue({ additionalRequests: 'No' });

            await exui_pages.draftHearingRequirementsSubmit.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsSubmit.submit();

            await exui_pages.draftHearingRequirementsConfirm.verifyUserIsOnPage();
            await exui_pages.draftHearingRequirementsConfirm.returnToCaseDetails();

            await exui_pages.caseOverview.verifyUserIsOnPage({});
            await exui_pages.caseOverview.verifyAlertMessageAfterSubmittingEvent({ eventSubmitted: 'Submit hearing requirements' });
          });

          await exui_caseOfficerApiClient.submitReviewHearingRequirementsEvent({
            caseId: caseID,
            grantOrRefuseAnyAdjustmentsRequested: 'Granted',
            anyAdditionalInstructions: 'No',
            hearingType: 'Video',
            isApplicationSuitableToFloat: 'No',
            isRemoteHearingAllowed: 'Granted',
          });

          await exui_caseOfficerApiClient.submitRequestResponseReviewEvent({
            caseId: caseID,
          });

          await exui_homeOfficeUserApiClient.submitUploadHomeOfficeAppealResponseEvent({
            caseId: caseID,
            appealReviewOutcome: 'Decision maintained',
          });

          await test.step('Case officer: Force case - Prepare for hearing', async () => {
            const caseOfficerContext = await newBrowserContextAndPage({ user: 'caseOfficer' });
            const caseOfficerExuiPages = await exui_pages.newPageContext({ pageContext: caseOfficerContext });

            await caseOfficerExuiPages.caseOverview.goTo({ caseId: caseID });
            await caseOfficerExuiPages.caseOverview.refreshPageUntilExpectedTextIsVisible({
              expectedText: `Check the response uploaded by the respondent.`,
            });
            await caseOfficerExuiPages.caseOverview.selectEventFromDropdown({ eventToSelect: 'Force case - prepare hearing' });

            await caseOfficerExuiPages.forceCaseToPrepareForHearing.verifyUserIsOnPage();
            await caseOfficerExuiPages.forceCaseToPrepareForHearing.verifyAllTextOnPage();
            await caseOfficerExuiPages.forceCaseToPrepareForHearing.submitEvent();

            await caseOfficerExuiPages.caseOverview.verifyAlertMessageAfterSubmittingEvent({
              eventSubmitted: 'Force case - prepare hearing',
            });
          });

          await exui_caseOfficerApiClient.submitCreateCaseSummaryEvent({
            caseId: caseID,
          });

          await exui_caseOfficerApiClient.submitGenerateHearingBundleEvent({
            caseId: caseID,
          });

          await exui_caseOfficerApiClient.submitDecisionAndReasonsStartedEvent({
            caseId: caseID,
            doYouAgreeWithImmigrationHistory: 'Yes',
            doYouAgreeWithscheduleOfIssuesAgreement: 'Yes',
          });
        } else {
        }
      },
    );
  });
});
