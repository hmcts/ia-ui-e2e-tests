import { YesOrNoType } from '../../../../citizen-types';

interface NoMultiMediaEvidenceData {
  multimediaEvidence: 'No';
}

interface YesMultiMediaEvidenceData {
  multimediaEvidence: 'Yes';
  multimediaEvidenceDescription: string;
}

export class HearingRequirementsMultiMediaEvidence {
  public async doYouHaveMultiMediaEvidence(
    doYouHaveMultiMediaEvidence: YesOrNoType,
    multimediaEvidenceDescription?: string,
  ): Promise<NoMultiMediaEvidenceData | YesMultiMediaEvidenceData> {
    if (doYouHaveMultiMediaEvidence === 'No') {
      return {
        multimediaEvidence: 'No',
      };
    } else {
      if (!multimediaEvidenceDescription) {
        throw new Error('Multimedia evidence description is required when multimedia evidence is present.');
      }
      return {
        multimediaEvidence: 'Yes',
        multimediaEvidenceDescription: multimediaEvidenceDescription,
      };
    }
  }
}
