import {createSheetContext} from "@/sheets/common/sheetContext";
import {createBaseSheet} from "@/sheets/common/createBaseSheet";
import type {BaseSheet} from "@/types/sheet";

// Dungeons & Dragons sheet: replace the empty sheetInfo with game fields
export type DungeonsAndDragonsSheet = BaseSheet<"dungeons-and-dragons-5e", Record<string, never>>;

export const createEmptyDungeonsAndDragonsSheet = (): DungeonsAndDragonsSheet => createBaseSheet("dungeons-and-dragons-5e", {});

export const [DungeonsAndDragonsSheetContext, useDungeonsAndDragonsSheet] = createSheetContext<DungeonsAndDragonsSheet>("DungeonsAndDragonsSheetContext");
