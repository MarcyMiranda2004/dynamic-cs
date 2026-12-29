import {createSheetContext} from "@/sheets/common/sheetContext";
import type {Sheet} from "@/sheets/cyberpunkRed/utils/cyberpunkRedSheetState";

export const [CyberpunkRedSheetContext, useCyberpunkRedSheet] = createSheetContext<Sheet>("CyberpunkRedSheetContext");
