// Fields shared by every game sheet
export interface BaseSheet<TSystem extends string = string, TInfo = unknown> {
    id: string;
    gameSystem: TSystem;
    schemaVersion: number;
    name: string;
    playerName: string;
    portraitUrl: string;
    createdAt: string;
    lastUpdateAt: string;
    sheetInfo: TInfo; // game specific data
}

// Entry of a user-extendable label/value list
export interface LabeledField {
    label: string;
    value: string;
}

// #region Character creation
export interface CreationStep<TSheet extends BaseSheet = BaseSheet> {
    id: string;
    label: string;
    isComplete: (sheet: TSheet) => boolean;
}

export interface CreationProgress {
    done: number;
    total: number;
    nextStep: string | null;
}
// #endregion
