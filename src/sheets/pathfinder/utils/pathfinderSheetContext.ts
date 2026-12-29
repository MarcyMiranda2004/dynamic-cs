import {createSheetContext} from "@/sheets/common/sheetContext";
import {createBaseSheet} from "@/sheets/common/createBaseSheet";
import type {BaseSheet} from "@/types/sheet";

// Pathfinder sheet: replace the empty sheetInfo with game fields
export type PathfinderSheet = BaseSheet<"pathfinder-2e", Record<string, never>>;

export const createEmptyPathfinderSheet = (): PathfinderSheet => createBaseSheet("pathfinder-2e", {});

export const [PathfinderSheetContext, usePathfinderSheet] = createSheetContext<PathfinderSheet>("PathfinderSheetContext");
