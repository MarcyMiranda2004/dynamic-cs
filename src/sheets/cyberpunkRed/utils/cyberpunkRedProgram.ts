// #region Netrunner
export type ProgramClass = "boost" | "defensive" | "offensive";
export type OffensiveTarget = "anti-operator" | "anti-program";

export const PROGRAM_CLASS_LABELS: Record<ProgramClass, string> = {
    boost: "Boost",
    defensive: "Difensiva",
    offensive: "Offensiva",
};

export const OFFENSIVE_TARGET_LABELS: Record<OffensiveTarget, string> = {
    "anti-operator": "Anti-Operatore",
    "anti-program": "Anti-Programma",
};

// Only offensive programs have a target
export type Program = {
    name: string;
    att: number;
    def: number;
    rez: number;
    damage: string; // e.g. "2d6", empty if none
    effect: string;
} & (
        | {class: "boost" | "defensive"}
        | {class: "offensive"; target: OffensiveTarget}
    );

// The same program can fill more than one slot
export interface DeckSlot {
    slot: number; // 1-based position
    program: Program | null;
}

export interface NetrunnerSection {
    deck: DeckSlot[];
}
// #endregion