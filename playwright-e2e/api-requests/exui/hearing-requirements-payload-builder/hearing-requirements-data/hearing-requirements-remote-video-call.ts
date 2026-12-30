import { YesOrNoType } from '../../../../citizen-types';

interface NoConsiderationsForRemoteVideoCallData {
  remoteVideoCall: 'No';
}

interface YesConsiderationsForRemoteVideoCallData {
  remoteVideoCall: 'Yes';
  remoteVideoCallDescription: string;
}

export class HearingRequirementsRemoteVideoCall {
  public async anyConsiderationForSuitabilityOfRemoteCall(
    anyConsiderationForSuitabilityOfRemoteCall: YesOrNoType,
    remoteVideoCallDescription?: string,
  ): Promise<NoConsiderationsForRemoteVideoCallData | YesConsiderationsForRemoteVideoCallData> {
    if (anyConsiderationForSuitabilityOfRemoteCall === 'No') {
      return {
        remoteVideoCall: 'No',
      };
    } else {
      if (!remoteVideoCallDescription) {
        throw new Error('Remote video call description is required when remote video call is suitable.');
      }
      return {
        remoteVideoCall: 'Yes',
        remoteVideoCallDescription: remoteVideoCallDescription,
      };
    }
  }
}
