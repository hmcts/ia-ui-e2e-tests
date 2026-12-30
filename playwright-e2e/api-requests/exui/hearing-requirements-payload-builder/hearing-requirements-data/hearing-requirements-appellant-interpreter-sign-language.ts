import { SignLanguagesType, SIGN_LANGUAGE_NAME_TO_CODE } from '../../../../citizen-types';

interface AppellantInterpreterSignLanguageData {
  appellantInterpreterSignLanguage: {
    languageRefData: {
      list_items: [
        {
          code: (typeof SIGN_LANGUAGE_NAME_TO_CODE)[SignLanguagesType];
          label: SignLanguagesType;
        },
      ];
      value: {
        code: (typeof SIGN_LANGUAGE_NAME_TO_CODE)[SignLanguagesType];
        label: SignLanguagesType;
      };
    };
    languageManualEntry: [];
    languageManualEntryDescription: null;
  };
}

export class HearingRequirementsAppellantInterpreterSignLanguage {
  public async whichSignLanguageIsNeeded(signLanguage: SignLanguagesType): Promise<AppellantInterpreterSignLanguageData> {
    return {
      appellantInterpreterSignLanguage: {
        languageRefData: {
          list_items: [
            {
              code: SIGN_LANGUAGE_NAME_TO_CODE[signLanguage],
              label: signLanguage,
            },
          ],
          value: {
            code: SIGN_LANGUAGE_NAME_TO_CODE[signLanguage],
            label: signLanguage,
          },
        },
        languageManualEntry: [],
        languageManualEntryDescription: null,
      },
    };
  }
}
