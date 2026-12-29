import type {BaseSheet} from "@/types/sheet";

// Common envelope of every new sheet; each game passes its own data
export const createBaseSheet = <TSystem extends string, TInfo>(
    gameSystem: TSystem,
    sheetInfo: TInfo
): BaseSheet<TSystem, TInfo> => {
    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),
        gameSystem,
        schemaVersion: 1,
        name: "",
        playerName: "",
        portraitUrl: "",
        createdAt: now,
        lastUpdateAt: now,
        sheetInfo,
    };
};
