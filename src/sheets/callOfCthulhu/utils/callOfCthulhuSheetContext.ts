import {createSheetContext} from "@/sheets/common/sheetContext";
import {createBaseSheet} from "@/sheets/common/createBaseSheet";
import type {BaseSheet} from "@/types/sheet";

// Call of Cthulhu sheet: replace the empty sheetInfo with game fields
export type CallOfCthulhuSheet = BaseSheet<"call-of-cthulhu-7e", Record<string, never>>;

export const createEmptyCallOfCthulhuSheet = (): CallOfCthulhuSheet => createBaseSheet("call-of-cthulhu-7e", {});

export const [CallOfCthulhuSheetContext, useCallOfCthulhuSheet] = createSheetContext<CallOfCthulhuSheet>("CallOfCthulhuSheetContext");
