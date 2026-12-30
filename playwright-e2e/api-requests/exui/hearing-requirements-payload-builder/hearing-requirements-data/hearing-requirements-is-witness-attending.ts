import { YesOrNoType } from '../../../../citizen-types';
import { v4 as uuidv4 } from 'uuid';

interface WitnessIsNotAttendingData {
  isWitnessesAttending: 'No';
}

interface witnessIsAttendingData {
  isWitnessesAttending: 'Yes';
  witnessDetails: [
    {
      value: {
        isWitnessDeleted: null;
        witnessName: string;
        witnessFamilyName: string;
        witnessPartyId: string;
      };
      id: string;
    },
  ];
}

export class HearingRequirementsIsWitnessAttending {
  public async isWitnessAttending(
    isWitnessesAttending: YesOrNoType,
    witnessName?: {
      witnessFirstName: string;
      wintessLastName: string;
    },
  ): Promise<WitnessIsNotAttendingData | witnessIsAttendingData> {
    if (isWitnessesAttending === 'No') {
      return {
        isWitnessesAttending: 'No',
      };
    } else {
      if (!witnessName) {
        throw new Error('Witness name must be provided when witness is attending');
      }
      return {
        isWitnessesAttending: 'Yes',
        witnessDetails: [
          {
            value: {
              isWitnessDeleted: null,
              witnessName: witnessName.witnessFirstName,
              witnessFamilyName: witnessName.wintessLastName,
              witnessPartyId: uuidv4(),
            },
            id: '1',
          },
        ],
      };
    }
  }
}
