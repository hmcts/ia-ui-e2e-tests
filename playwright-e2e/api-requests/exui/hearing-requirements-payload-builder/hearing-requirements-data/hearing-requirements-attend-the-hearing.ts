import { YesOrNoType } from '../../../../citizen-types';

interface AttendTheHearingData {
  isAppellantAttendingTheHearing: YesOrNoType;
}

export class HearingRequirementsAttendTheHearing {
  public async isAppellantAttendingTheHearing(isAppellantAttendingTheHearing: YesOrNoType): Promise<AttendTheHearingData> {
    return {
      isAppellantAttendingTheHearing: isAppellantAttendingTheHearing,
    };
  }
}
