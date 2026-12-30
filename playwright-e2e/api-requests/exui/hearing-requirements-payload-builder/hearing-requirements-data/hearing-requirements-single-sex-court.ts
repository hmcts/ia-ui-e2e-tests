import { YesOrNoType } from '../../../../citizen-types';

interface SingleSexCourtData {
  singleSexCourt: YesOrNoType;
}

export class HearingRequirementsSingleSexCourt {
  public async doesAppellantNeedSingleSexCourt(doesAppellantNeedSingleSexCourt: YesOrNoType): Promise<SingleSexCourtData> {
    return {
      singleSexCourt: doesAppellantNeedSingleSexCourt,
    };
  }
}
