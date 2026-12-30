import { YesOrNoType } from '../../../../citizen-types';

interface NoAddtionalRequestsData {
  additionalRequests: 'No';
}

interface YesAddtionalRequestsData {
  additionalRequests: 'Yes';
  additionalRequestsDescription: string;
}

export class HearingRequirementsAddtionalRequests {
  public async isThereAnythingElseYouWouldLikeToRequest(
    isThereAnythingElseYouWouldLikeToRequest: YesOrNoType,
    additionalRequestsDescription?: string,
  ): Promise<NoAddtionalRequestsData | YesAddtionalRequestsData> {
    if (isThereAnythingElseYouWouldLikeToRequest === 'No') {
      return {
        additionalRequests: 'No',
      };
    } else {
      if (!additionalRequestsDescription) {
        throw new Error('Additional requests description is required when additional requests are made.');
      }
      return {
        additionalRequests: 'Yes',
        additionalRequestsDescription: additionalRequestsDescription,
      };
    }
  }
}
