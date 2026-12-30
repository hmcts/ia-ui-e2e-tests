import { InterpreterLanguageCategoryType } from '../../../../exui-event-types';

interface WhichWitnessRequiresInterpreterData {
  witness1: {
    witnessPartyId: string;
    witnessName: string;
    witnessFamilyName: string;
  };
  witness1InterpreterLanguageCategory: InterpreterLanguageCategoryType[];
}

export class HearingRequirementsWhichWitnessRequiresInterpreter {
  public async whatTypeOfInterpreterDoesWitnessNeed(options: {
    witnessInterpreterLanguageCategory: InterpreterLanguageCategoryType[];
    witnessPartyId: string;
    witnessName: string;
    witnessFamilyName: string;
  }): Promise<WhichWitnessRequiresInterpreterData> {
    return {
      witness1: {
        witnessPartyId: options.witnessPartyId,
        witnessName: options.witnessName,
        witnessFamilyName: options.witnessFamilyName,
      },
      witness1InterpreterLanguageCategory: options.witnessInterpreterLanguageCategory,
    };
  }
}
