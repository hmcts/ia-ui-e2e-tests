import { YesOrNoType } from '../../../../citizen-types';
import { DataUtils } from '../../../../utils';

interface NoDatesToAvoidData {
  datesToAvoidYesNo: 'No';
  hearingDateRangeDescription: string;
}

interface YesDatesToAvoidData {
  datesToAvoidYesNo: 'Yes';
  hearingDateRangeDescription: string;
  datesToAvoid: [
    {
      value: {
        dateToAvoid: string;
        dateToAvoidReason: string;
      };
      id: null;
    },
  ];
}

export class HearingRequirementsDatesToAvoid {
  private dataUtils = new DataUtils();

  public async datesToAvoid(
    anyDatesToAvoid: YesOrNoType,
    datesToAvoid?: { day: number; month: number; year: number; dateToAvoidReason: string },
  ): Promise<NoDatesToAvoidData | YesDatesToAvoidData> {
    const FourteenDaysFromNow = (
      await this.dataUtils.getDateFromToday({ dayOffset: 14, formattingOptions: { day: 'numeric', month: 'short', year: 'numeric' } })
    ).formattedDate;

    const EightyFourDaysFromNow = (
      await this.dataUtils.getDateFromToday({ dayOffset: 84, formattingOptions: { day: 'numeric', month: 'short', year: 'numeric' } })
    ).formattedDate;

    const HearingDateRangeDescription = `Only include dates between ${FourteenDaysFromNow} and ${EightyFourDaysFromNow}.`;

    if (anyDatesToAvoid === 'No') {
      return {
        datesToAvoidYesNo: 'No',
        hearingDateRangeDescription: HearingDateRangeDescription,
      };
    } else {
      if (!datesToAvoid) {
        throw new Error('Dates to avoid are required when answering yes to any dates to avoid');
      }
      return {
        datesToAvoidYesNo: 'Yes',
        hearingDateRangeDescription: HearingDateRangeDescription,
        datesToAvoid: [
          {
            value: {
              dateToAvoid: `${datesToAvoid.year}-${String(datesToAvoid.month).padStart(2, '0')}-${String(datesToAvoid.day).padStart(2, '0')}`,
              dateToAvoidReason: datesToAvoid.dateToAvoidReason,
            },
            id: null,
          },
        ],
      };
    }
  }
}
