import { YesOrNoType } from '../../../../citizen-types';

interface IsHearingRoomNeededData {
  isHearingRoomNeeded: YesOrNoType;
}

export class HearingRequirementsIsHearingRoomNeeded {
  public async isRoomWithStepFreeAccessNeeded(isRoomWithStepFreeAccessNeeded: YesOrNoType): Promise<IsHearingRoomNeededData> {
    return {
      isHearingRoomNeeded: isRoomWithStepFreeAccessNeeded,
    };
  }
}
