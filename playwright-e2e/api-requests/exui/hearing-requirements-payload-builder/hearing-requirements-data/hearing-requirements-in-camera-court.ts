import { YesOrNoType } from '../../../../citizen-types';

interface NoInCameraCourtData {
  inCameraCourt: 'No';
}

interface YesInCameraCourtData {
  inCameraCourt: 'Yes';
  inCameraCourtDescription: string;
}

export class HearingRequirementsInCameraCourt {
  public async doesAppellantNeedInCameraCourt(
    doesAppellantNeedInCameraCourt: YesOrNoType,
    inCameraCourtDescription?: string,
  ): Promise<NoInCameraCourtData | YesInCameraCourtData> {
    if (doesAppellantNeedInCameraCourt === 'No') {
      return {
        inCameraCourt: 'No',
      };
    } else {
      if (!inCameraCourtDescription) {
        throw new Error('In camera court description is required when in camera court is requested.');
      }
      return {
        inCameraCourt: 'Yes',
        inCameraCourtDescription: inCameraCourtDescription,
      };
    }
  }
}
