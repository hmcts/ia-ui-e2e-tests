import { YesOrNoType } from '../../../../citizen-types';

interface AppellantInterpreterServicesNeededData {
  isInterpreterServicesNeeded: YesOrNoType;
}

export class HearingRequirementsAppellantInterpreterServicesNeeded {
  public async doesAppellantNeedInterpreterServices(
    isAppellantInterpreterServicesNeeded: YesOrNoType,
  ): Promise<AppellantInterpreterServicesNeededData> {
    return {
      isInterpreterServicesNeeded: isAppellantInterpreterServicesNeeded,
    };
  }
}
