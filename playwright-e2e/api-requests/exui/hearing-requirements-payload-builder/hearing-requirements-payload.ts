import {
  HearingRequirementsAttendTheHearing,
  HearingRequirementsOralEvidence,
  HearingRequirementsIsWitnessAttending,
  HearingRequirementsOralEvidenceFromOutsideUk,
  HearingRequirementsAddtionalRequests,
  HearingRequirementsAppellantInterpreterLanguageCategory,
  HearingRequirementsAppellantInterpreterServicesNeeded,
  HearingRequirementsAppellantInterpreterSignLanguage,
  HearingRequirementsAppellantInterprterSpokenLanguage,
  HearingRequirementsInCameraCourt,
  HearingRequirementsIsHearingLoopNeeded,
  HearingRequirementsMultiMediaEvidence,
  HearingRequirementsPastExperiences,
  HearingRequirementsPhysicalOrMentalHealthIssues,
  HearingRequirementsRemoteVideoCall,
  HearingRequirementsSingleSexCourt,
  HearingRequirementsSingleSexCourtType,
  HearingRequirementsWhichWitnessRequiresInterpreter,
  HearingRequirementsWitnessInterpreterServicesNeeded,
  HearingRequirementsWitnessInterpreterSignLanguage,
  HearingRequirementsWitnessInterpreterSpokenLanguage,
  HearingRequirementsIsHearingRoomNeeded,
  HearingRequirementsDatesToAvoid,
} from './hearing-requirements-data/index';

import { DataUtils } from '../../../utils/data.utils';

export class HearingRequirementsPayload {
  private hearingRequirementsAttendTheHearing = new HearingRequirementsAttendTheHearing();
  private hearingRequirementsOralEvidence = new HearingRequirementsOralEvidence();
  private hearingRequirementsIsWitnessAttending = new HearingRequirementsIsWitnessAttending();
  private hearingRequirementsOralEvidenceFromOutsideUk = new HearingRequirementsOralEvidenceFromOutsideUk();
  private hearingRequirementsAddtionalRequests = new HearingRequirementsAddtionalRequests();
  private hearingRequirementsAppellantInterpreterLanguageCategory = new HearingRequirementsAppellantInterpreterLanguageCategory();
  private hearingRequirementsAppellantInterpreterServicesNeeded = new HearingRequirementsAppellantInterpreterServicesNeeded();
  private hearingRequirementsAppellantInterpreterSignLanguage = new HearingRequirementsAppellantInterpreterSignLanguage();
  private hearingRequirementsAppellantInterprterSpokenLanguage = new HearingRequirementsAppellantInterprterSpokenLanguage();
  private hearingRequirementsInCameraCourt = new HearingRequirementsInCameraCourt();
  private hearingRequirementsIsHearingLoopNeeded = new HearingRequirementsIsHearingLoopNeeded();
  private hearingRequirementsMultiMediaEvidence = new HearingRequirementsMultiMediaEvidence();
  private hearingRequirementsPastExperiences = new HearingRequirementsPastExperiences();
  private hearingRequirementsPhysicalOrMentalHealthIssues = new HearingRequirementsPhysicalOrMentalHealthIssues();
  private hearingRequirementsRemoteVideoCall = new HearingRequirementsRemoteVideoCall();
  private hearingRequirementsSingleSexCourt = new HearingRequirementsSingleSexCourt();
  private hearingRequirementsSingleSexCourtType = new HearingRequirementsSingleSexCourtType();
  private hearingRequirementsWhichWitnessRequiresInterpreter = new HearingRequirementsWhichWitnessRequiresInterpreter();
  private hearingRequirementsWitnessInterpreterServicesNeeded = new HearingRequirementsWitnessInterpreterServicesNeeded();
  private hearingRequirementsWitnessInterpreterSignLanguage = new HearingRequirementsWitnessInterpreterSignLanguage();
  private hearingRequirementsWitnessInterpreterSpokenLanguage = new HearingRequirementsWitnessInterpreterSpokenLanguage();
  private hearingRequirementsIsHearingRoomNeeded = new HearingRequirementsIsHearingRoomNeeded();
  private hearingRequirementsDatesToAvoid = new HearingRequirementsDatesToAvoid();
  private dataUtils = new DataUtils();

  public async buildHearingRequirementsPayload(options: {
    pathToTake: 'Minimal Path' | 'Maximum Path';
    is24WeekAppeal: 'Yes' | null;
  }): Promise<JSON> {
    const finalPayload: any = {};

    const addToFinalPayload = (data: object): void => {
      Object.assign(finalPayload, data);
    };

    switch (options.pathToTake) {
      case 'Minimal Path':
        addToFinalPayload(await this.hearingRequirementsAttendTheHearing.isAppellantAttendingTheHearing('No'));
        addToFinalPayload(await this.hearingRequirementsOralEvidence.isAppellantGivingOralEvidence('No'));
        addToFinalPayload(await this.hearingRequirementsIsWitnessAttending.isWitnessAttending('No'));
        addToFinalPayload(await this.hearingRequirementsOralEvidenceFromOutsideUk.isAnyoneGivingOralEvidenceOutsideUk('No'));
        addToFinalPayload(await this.hearingRequirementsAppellantInterpreterServicesNeeded.doesAppellantNeedInterpreterServices('No'));
        addToFinalPayload(await this.hearingRequirementsIsHearingRoomNeeded.isRoomWithStepFreeAccessNeeded('No'));
        addToFinalPayload(await this.hearingRequirementsIsHearingLoopNeeded.doYouNeedAHearingLoop('No'));
        addToFinalPayload(await this.hearingRequirementsRemoteVideoCall.anyConsiderationForSuitabilityOfRemoteCall('No'));
        addToFinalPayload(await this.hearingRequirementsPhysicalOrMentalHealthIssues.doesAppellandHavePhysicalOrMentalHealthIssues('No'));
        addToFinalPayload(await this.hearingRequirementsPastExperiences.anyPastExperiencesThatCanImpact('No'));
        addToFinalPayload(await this.hearingRequirementsMultiMediaEvidence.doYouHaveMultiMediaEvidence('No'));
        addToFinalPayload(await this.hearingRequirementsSingleSexCourt.doesAppellantNeedSingleSexCourt('No'));
        addToFinalPayload(await this.hearingRequirementsInCameraCourt.doesAppellantNeedInCameraCourt('No'));
        addToFinalPayload(await this.hearingRequirementsAddtionalRequests.isThereAnythingElseYouWouldLikeToRequest('No'));
        if (options.is24WeekAppeal !== 'Yes') {
          addToFinalPayload(await this.hearingRequirementsDatesToAvoid.datesToAvoid('No'));
        }
        break;
      case 'Maximum Path':
        addToFinalPayload(await this.hearingRequirementsAttendTheHearing.isAppellantAttendingTheHearing('Yes'));
        addToFinalPayload(await this.hearingRequirementsOralEvidence.isAppellantGivingOralEvidence('Yes'));
        const witnessData = await this.hearingRequirementsIsWitnessAttending.isWitnessAttending('Yes', {
          witnessFirstName: 'Mike',
          wintessLastName: 'Jones',
        });
        addToFinalPayload(witnessData);
        if (!('witnessDetails' in witnessData)) {
          throw new Error('Witness details are required for the maximum path');
        }
        addToFinalPayload(await this.hearingRequirementsOralEvidenceFromOutsideUk.isAnyoneGivingOralEvidenceOutsideUk('Yes'));
        addToFinalPayload(await this.hearingRequirementsAppellantInterpreterServicesNeeded.doesAppellantNeedInterpreterServices('Yes'));
        addToFinalPayload(
          await this.hearingRequirementsAppellantInterpreterLanguageCategory.whatTypeOfInterpreterDoesAppellantNeed([
            'signLanguageInterpreter',
            'spokenLanguageInterpreter',
          ]),
        );
        addToFinalPayload(await this.hearingRequirementsAppellantInterprterSpokenLanguage.whichSpokenLanguageIsNeeded('Mandarin'));
        addToFinalPayload(await this.hearingRequirementsAppellantInterpreterSignLanguage.whichSignLanguageIsNeeded('Makaton'));
        addToFinalPayload(await this.hearingRequirementsWitnessInterpreterServicesNeeded.doesAnyWitnessNeedInterpreterServices('Yes'));
        addToFinalPayload(
          await this.hearingRequirementsWhichWitnessRequiresInterpreter.whatTypeOfInterpreterDoesWitnessNeed({
            witnessInterpreterLanguageCategory: ['signLanguageInterpreter', 'spokenLanguageInterpreter'],
            witnessPartyId: witnessData.witnessDetails[0].value.witnessPartyId,
            witnessName: witnessData.witnessDetails[0].value.witnessName,
            witnessFamilyName: witnessData.witnessDetails[0].value.witnessFamilyName,
          }),
        );
        addToFinalPayload(await this.hearingRequirementsWitnessInterpreterSpokenLanguage.whichSpokenLanguageIsNeeded('Portuguese'));
        addToFinalPayload(await this.hearingRequirementsWitnessInterpreterSignLanguage.whichSignLanguageIsNeeded('Palantypist / Speech to text'));
        addToFinalPayload(await this.hearingRequirementsIsHearingRoomNeeded.isRoomWithStepFreeAccessNeeded('Yes'));
        addToFinalPayload(await this.hearingRequirementsIsHearingLoopNeeded.doYouNeedAHearingLoop('Yes'));
        addToFinalPayload(
          await this.hearingRequirementsRemoteVideoCall.anyConsiderationForSuitabilityOfRemoteCall('Yes', 'Test video call suitability'),
        );
        addToFinalPayload(
          await this.hearingRequirementsPhysicalOrMentalHealthIssues.doesAppellandHavePhysicalOrMentalHealthIssues(
            'Yes',
            'Test physical or mental health issues',
          ),
        );
        addToFinalPayload(
          await this.hearingRequirementsPastExperiences.anyPastExperiencesThatCanImpact('Yes', 'Test past experiences that can impact'),
        );
        addToFinalPayload(await this.hearingRequirementsMultiMediaEvidence.doYouHaveMultiMediaEvidence('Yes', 'Test multi-media evidence'));
        addToFinalPayload(await this.hearingRequirementsSingleSexCourt.doesAppellantNeedSingleSexCourt('Yes'));
        addToFinalPayload(await this.hearingRequirementsSingleSexCourtType.whatTypeOfCourtIsNeeded('All male', 'Test single sex court type'));
        addToFinalPayload(await this.hearingRequirementsInCameraCourt.doesAppellantNeedInCameraCourt('Yes', 'Test in-camera court requirement'));
        addToFinalPayload(
          await this.hearingRequirementsAddtionalRequests.isThereAnythingElseYouWouldLikeToRequest('Yes', 'Test additional requests'),
        );

        if (options.is24WeekAppeal !== 'Yes') {
          const DateToAvoid = await this.dataUtils.getDateFromToday({ dayOffset: 25 });
          addToFinalPayload(
            await this.hearingRequirementsDatesToAvoid.datesToAvoid('Yes', {
              day: DateToAvoid.day,
              month: DateToAvoid.month,
              year: DateToAvoid.year,
              dateToAvoidReason: 'Test date to avoid reason',
            }),
          );
        }
        break;
    }

    return finalPayload;
  }
}
