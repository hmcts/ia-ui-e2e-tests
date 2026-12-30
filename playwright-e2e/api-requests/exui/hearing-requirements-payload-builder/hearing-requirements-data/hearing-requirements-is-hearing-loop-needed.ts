import { YesOrNoType } from '../../../../citizen-types';

interface IsHearingLoopNeededData {
  isHearingLoopNeeded: YesOrNoType;
}

export class HearingRequirementsIsHearingLoopNeeded {
  public async doYouNeedAHearingLoop(doYouNeedAHearingLoop: YesOrNoType): Promise<IsHearingLoopNeededData> {
    return {
      isHearingLoopNeeded: doYouNeedAHearingLoop,
    };
  }
}
