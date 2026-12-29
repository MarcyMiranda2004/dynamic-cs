import {createSheetContext} from "@/sheets/common/sheetContext";
import {createBaseSheet} from "@/sheets/common/createBaseSheet";
import type {BaseSheet} from "@/types/sheet";

// 7th Sea sheet: replace the empty sheetInfo with game fields
export type SeventhSeaSheet = BaseSheet<"7th-sea-3e", Record<string, never>>;

export const createEmptySeventhSeaSheet = (): SeventhSeaSheet => createBaseSheet("7th-sea-3e", {});

export const [SeventhSeaSheetContext, useSeventhSeaSheet] = createSheetContext<SeventhSeaSheet>("SeventhSeaSheetContext");
