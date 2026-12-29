// #region Cyberware
export interface CyberwareItem {
    name: string;
    date: string;
    description: string; // shown in the detail view
    span: number; // slots taken
    image?: string; // URL, replaces the letter in compact mode
}

// Empty (null) or an implant, which can span several slots
export type CyberwareCell = CyberwareItem | null;

// Category needing a base component (e.g. Cybereye): slots stay locked until it is installed
export interface CyberwareSlot {
    installed: boolean;
    cells: CyberwareCell[];
}

// Category with no base component
export interface CyberwareCategory {
    cells: CyberwareCell[];
}

export const CYBERWARE_SLOT_KEYS = [
    "cyberAudioSystem",
    "rightCyberEye",
    "leftCyberEye",
    "neuralLink",
    "rightCyberArm",
    "leftCyberArm",
    "rightCyberLeg",
    "leftCyberLeg",
] as const;
export type CyberwareSlotKey = (typeof CYBERWARE_SLOT_KEYS)[number];

export const CYBERWARE_CATEGORY_KEYS = [
    "internalImplants",
    "externalImplants",
    "fashionware",
    "borgware",
] as const;
export type CyberwareCategoryKey = (typeof CYBERWARE_CATEGORY_KEYS)[number];

export type CyberwareKey = CyberwareSlotKey | CyberwareCategoryKey;

export interface CyberwareSection {
    cyberAudioSystem: CyberwareSlot;
    rightCyberEye: CyberwareSlot;
    leftCyberEye: CyberwareSlot;
    neuralLink: CyberwareSlot;
    rightCyberArm: CyberwareSlot;
    leftCyberArm: CyberwareSlot;
    rightCyberLeg: CyberwareSlot;
    leftCyberLeg: CyberwareSlot;
    internalImplants: CyberwareCategory;
    externalImplants: CyberwareCategory;
    fashionware: CyberwareCategory;
    borgware: CyberwareCategory;
}

// Slots given by the rules; the user can add more
export const CYBERWARE_BASE_SLOTS: Record<CyberwareKey, number> = {
    cyberAudioSystem: 3,
    rightCyberEye: 3,
    leftCyberEye: 3,
    neuralLink: 5,
    rightCyberArm: 4,
    leftCyberArm: 4,
    rightCyberLeg: 4,
    leftCyberLeg: 4,
    internalImplants: 7,
    externalImplants: 7,
    fashionware: 7,
    borgware: 0,
};

// Largest span a single implant can take
export const MAX_ITEM_SPAN = 7;
// #endregion

// #region Helpers
export const hasBaseComponent = (key: CyberwareKey): key is CyberwareSlotKey =>
    (CYBERWARE_SLOT_KEYS as readonly CyberwareKey[]).includes(key);

export const createEmptyCells = (key: CyberwareKey): CyberwareCell[] =>
    Array.from({length: CYBERWARE_BASE_SLOTS[key]}, () => null);

export const createBlankItem = (): CyberwareItem => ({name: "", date: "", description: "", span: 1});

// Summary of one category
export interface CyberwareGroup {
    key: CyberwareKey;
    base: number;
    cells: CyberwareCell[];
    needsBase: boolean; // has a base component
    installed: boolean; // always true without a base component
    locked: boolean; // base component missing
    total: number; // base plus extra slots
    used: number; // slots taken by implants
}

export const getCyberwareGroup = (cyberware: CyberwareSection, key: CyberwareKey): CyberwareGroup => {
    const entry = cyberware[key];
    const needsBase = hasBaseComponent(key);
    const installed = "installed" in entry ? entry.installed : true;

    return {
        key,
        base: CYBERWARE_BASE_SLOTS[key],
        cells: entry.cells,
        needsBase,
        installed,
        locked: needsBase && !installed,
        total: entry.cells.reduce((sum, cell) => sum + (cell?.span ?? 1), 0),
        used: entry.cells.reduce((sum, cell) => sum + (cell?.span ?? 0), 0),
    };
};

// A cell with its position; `start` is 1-based, `extra` means beyond the rule slots
export interface CyberwareSlotView {
    index: number;
    item: CyberwareItem | null;
    start: number;
    span: number;
    extra: boolean;
}

export const layoutCells = (cells: CyberwareCell[], base: number): CyberwareSlotView[] => {
    let start = 1;
    return cells.map((item, index) => {
        const span = item?.span ?? 1;
        const view = {index, item, start, span, extra: start > base};
        start += span;
        return view;
    });
};

// Removing an implant frees all the slots it covered
export const clearItem = (cells: CyberwareCell[], index: number): CyberwareCell[] => {
    const span = cells[index]?.span ?? 1;
    return [...cells.slice(0, index), ...Array.from({length: span}, () => null), ...cells.slice(index + 1)];
};

// Growing takes free slots after the implant, then before it, then adds new ones.
// Shrinking gives slots back. The returned index may differ.
export const resizeItem = (
    cells: CyberwareCell[],
    index: number,
    span: number
): {cells: CyberwareCell[]; index: number} => {
    const item = cells[index];
    if (!item || span === item.span) return {cells, index};

    const resized = cells.map((cell, i) => (i === index ? {...item, span} : cell));
    const delta = span - item.span;

    if (delta < 0) {
        const freed = Array.from({length: -delta}, () => null);
        return {cells: [...resized.slice(0, index + 1), ...freed, ...resized.slice(index + 1)], index};
    }

    const after = resized.map((_, i) => i).filter((i) => i > index);
    const before = resized.map((_, i) => i).filter((i) => i < index).reverse();
    const consumed = new Set([...after, ...before].filter((i) => resized[i] === null).slice(0, delta));

    return {
        cells: resized.filter((_, i) => !consumed.has(i)),
        index: index - [...consumed].filter((i) => i < index).length,
    };
};
// #endregion
