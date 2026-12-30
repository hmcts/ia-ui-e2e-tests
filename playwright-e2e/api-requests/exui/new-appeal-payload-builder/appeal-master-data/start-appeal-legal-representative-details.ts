import { YesOrNoType } from '../../../../citizen-types.js';
interface StartAppealLegalRepresentativeDetailsData {
  legalRepCompany: string;
  legalRepName: string;
  legalRepFamilyName: string;
  legalRepMobilePhoneNumber: string;
  legalRepReferenceNumber: string;
  isFeePaymentEnabled: 'Yes';
  isRemissionsEnabled: 'Yes';
}

export class StartAppealLegalRepresentativeDetails {
  public async legalRepresentativeDetails(options: {
    legalRepCompany: string;
    legalRepName: string;
    legalRepFamilyName: string;
    legalRepMobilePhoneNumber: string;
    legalRepReferenceNumber: string;
  }): Promise<StartAppealLegalRepresentativeDetailsData> {
    return {
      legalRepCompany: options.legalRepCompany,
      legalRepName: options.legalRepName,
      legalRepFamilyName: options.legalRepFamilyName,
      legalRepMobilePhoneNumber: options.legalRepMobilePhoneNumber,
      legalRepReferenceNumber: options.legalRepReferenceNumber,
      isFeePaymentEnabled: 'Yes',
      isRemissionsEnabled: 'Yes',
    };
  }
}
