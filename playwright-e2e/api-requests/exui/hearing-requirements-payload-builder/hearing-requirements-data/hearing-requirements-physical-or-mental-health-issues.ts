import { YesOrNoType } from '../../../../citizen-types';

interface NoPhysicalOrMentalHealthIssuesData {
  physicalOrMentalHealthIssues: 'No';
}

interface YesPhysicalAndMentalHealthIssuesData {
  physicalOrMentalHealthIssues: 'Yes';
  physicalOrMentalHealthIssuesDescription: string;
}

export class HearingRequirementsPhysicalOrMentalHealthIssues {
  public async doesAppellandHavePhysicalOrMentalHealthIssues(
    doesAppellandHavePhysicalOrMentalHealthIssues: YesOrNoType,
    physicalOrMentalHealthIssuesDescription?: string,
  ): Promise<NoPhysicalOrMentalHealthIssuesData | YesPhysicalAndMentalHealthIssuesData> {
    if (doesAppellandHavePhysicalOrMentalHealthIssues === 'No') {
      return {
        physicalOrMentalHealthIssues: 'No',
      };
    } else {
      if (!physicalOrMentalHealthIssuesDescription) {
        throw new Error('Physical or mental health issues description is required when issues are present.');
      }
      return {
        physicalOrMentalHealthIssues: 'Yes',
        physicalOrMentalHealthIssuesDescription: physicalOrMentalHealthIssuesDescription,
      };
    }
  }
}
