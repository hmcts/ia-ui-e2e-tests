import { LanguagesType, LANGUAGE_NAME_TO_CODE } from '../../../../citizen-types';

interface WitnessInterpreterSpokenLanguageData {
  witness1InterpreterSpokenLanguage: {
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

export class HearingRequirementsWitnessInterpreterSpokenLanguage {
  public async whichSpokenLanguageIsNeeded(language: LanguagesType): Promise<WitnessInterpreterSpokenLanguageData> {
    return {
      witness1InterpreterSpokenLanguage: {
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
