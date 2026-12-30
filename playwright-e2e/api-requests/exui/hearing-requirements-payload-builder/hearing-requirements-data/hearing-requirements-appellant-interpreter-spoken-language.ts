import { LanguagesType, LANGUAGE_NAME_TO_CODE } from '../../../../citizen-types';

interface AppellantInterpreterSpokenLanguageData {
  appellantInterpreterSpokenLanguage: {
    languageRefData: {
      list_items: [
        {
          code: (typeof LANGUAGE_NAME_TO_CODE)[LanguagesType];
          label: LanguagesType;
        },
      ];
      value: {
        code: (typeof LANGUAGE_NAME_TO_CODE)[LanguagesType];
        label: LanguagesType;
      };
    };
    languageManualEntry: [];
    languageManualEntryDescription: null;
  };
}

export class HearingRequirementsAppellantInterprterSpokenLanguage {
  public async whichSpokenLanguageIsNeeded(language: LanguagesType): Promise<AppellantInterpreterSpokenLanguageData> {
    return {
      appellantInterpreterSpokenLanguage: {
        languageRefData: {
          list_items: [
            {
              code: LANGUAGE_NAME_TO_CODE[language],
              label: language,
            },
          ],
          value: {
            code: LANGUAGE_NAME_TO_CODE[language],
            label: language,
          },
        },
        languageManualEntry: [],
        languageManualEntryDescription: null,
      },
    };
  }
}
