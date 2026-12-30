import { InterpreterLanguageCategoryType } from '../../../../exui-event-types';

interface AppellantInterpreterLanguageCategoryData {
  appellantInterpreterLanguageCategory: InterpreterLanguageCategoryType[];
}

export class HearingRequirementsAppellantInterpreterLanguageCategory {
  public async whatTypeOfInterpreterDoesAppellantNeed(
    appellantInterpreterLanguageCategory: InterpreterLanguageCategoryType[],
  ): Promise<AppellantInterpreterLanguageCategoryData> {
    return {
      appellantInterpreterLanguageCategory: appellantInterpreterLanguageCategory,
    };
  }
}
