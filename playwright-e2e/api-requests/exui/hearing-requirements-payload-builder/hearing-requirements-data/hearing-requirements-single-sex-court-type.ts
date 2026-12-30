import { AllMaleOrFemaleHearingType } from '../../../../citizen-types';

interface SingleSexCourtTypeData {
  singleSexCourtType: AllMaleOrFemaleHearingType;
  singleSexCourtTypeDescription: string;
}

export class HearingRequirementsSingleSexCourtType {
  public async whatTypeOfCourtIsNeeded(
    whatTypeOfCourtIsNeeded: AllMaleOrFemaleHearingType,
    explainWhySingleSexCourtIsNeeded: string,
  ): Promise<SingleSexCourtTypeData> {
    return {
      singleSexCourtType: whatTypeOfCourtIsNeeded,
      singleSexCourtTypeDescription: explainWhySingleSexCourtIsNeeded,
    };
  }
}
