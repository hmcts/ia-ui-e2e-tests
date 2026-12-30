import { YesOrNoType } from '../../../../citizen-types';

interface OralEvidenceData {
  isAppellantGivingOralEvidence: YesOrNoType;
}

export class HearingRequirementsOralEvidence {
  public async isAppellantGivingOralEvidence(isAppellantGivingOralEvidence: YesOrNoType): Promise<OralEvidenceData> {
    return {
      isAppellantGivingOralEvidence: isAppellantGivingOralEvidence,
    };
  }
}
