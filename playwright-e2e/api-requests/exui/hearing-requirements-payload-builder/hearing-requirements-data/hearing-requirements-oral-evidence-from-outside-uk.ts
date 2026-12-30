import { YesOrNoType } from '../../../../citizen-types';

interface OralEvidenceFromOutsideUkData {
  isEvidenceFromOutsideUkInCountry: YesOrNoType;
}

export class HearingRequirementsOralEvidenceFromOutsideUk {
  public async isAnyoneGivingOralEvidenceOutsideUk(isAnyoneGivingOralEvidenceOutsideUk: YesOrNoType): Promise<OralEvidenceFromOutsideUkData> {
    return {
      isEvidenceFromOutsideUkInCountry: isAnyoneGivingOralEvidenceOutsideUk,
    };
  }
}
