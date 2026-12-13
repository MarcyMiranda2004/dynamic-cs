export interface BaseSheet {
    version: number;
    id: string;
    gameSystem: string;
    createdAt: string;
    lastUpdateAt: string;
}

// Campo con etichetta e valore, a elenco estendibile dall'utente (background di ruolo, moda...)
export interface LabeledField {
    label: string;
    value: string;
}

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
