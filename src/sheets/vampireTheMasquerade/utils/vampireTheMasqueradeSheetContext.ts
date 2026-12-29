import {createSheetContext} from "@/sheets/common/sheetContext";
import {createBaseSheet} from "@/sheets/common/createBaseSheet";
import type {BaseSheet} from "@/types/sheet";

// Vampire: The Masquerade sheet: replace the empty sheetInfo with game fields
export type VampireTheMasqueradeSheet = BaseSheet<"vampire-the-masquerade-6e", Record<string, never>>;

export const createEmptyVampireTheMasqueradeSheet = (): VampireTheMasqueradeSheet => createBaseSheet("vampire-the-masquerade-6e", {});

export const [VampireTheMasqueradeSheetContext, useVampireTheMasqueradeSheet] = createSheetContext<VampireTheMasqueradeSheet>("VampireTheMasqueradeSheetContext");
