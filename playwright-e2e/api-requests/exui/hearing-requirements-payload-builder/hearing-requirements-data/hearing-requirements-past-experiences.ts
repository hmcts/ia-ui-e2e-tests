import { YesOrNoType } from '../../../../citizen-types';

interface NoPastExperiencesData {
  pastExperiences: 'No';
}

interface YesPastExperiencesData {
  pastExperiences: 'Yes';
  pastExperiencesDescription: string;
}

export class HearingRequirementsPastExperiences {
  public async anyPastExperiencesThatCanImpact(
    anyPastExperiencesThatCanImpact: YesOrNoType,
    pastExperiencesDescription?: string,
  ): Promise<NoPastExperiencesData | YesPastExperiencesData> {
    if (anyPastExperiencesThatCanImpact === 'No') {
      return {
        pastExperiences: 'No',
      };
    } else {
      if (!pastExperiencesDescription) {
        throw new Error('Past experiences description is required when past experiences are present.');
      }
      return {
        pastExperiences: 'Yes',
        pastExperiencesDescription: pastExperiencesDescription,
      };
    }
  }
}
