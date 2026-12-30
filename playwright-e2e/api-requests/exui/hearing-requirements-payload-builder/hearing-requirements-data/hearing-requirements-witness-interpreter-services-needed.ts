import { YesOrNoType } from '../../../../citizen-types';

interface WitnessInterpreterServicesNeededData {
  isAnyWitnessInterpreterRequired: YesOrNoType;
}

export class HearingRequirementsWitnessInterpreterServicesNeeded {
  public async doesAnyWitnessNeedInterpreterServices(
    isAnyWitnessInterpreterServicesNeeded: YesOrNoType,
  ): Promise<WitnessInterpreterServicesNeededData> {
    return {
      isAnyWitnessInterpreterRequired: isAnyWitnessInterpreterServicesNeeded,
    };
  }
}
