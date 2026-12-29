import {createContext, useContext, type Context} from "react";
import type {BaseSheet} from "@/types/sheet";

// #region Base context
// Read-only access to any sheet, whatever the game
export interface SheetContextValue<TSheet extends BaseSheet = BaseSheet> {
    sheet: TSheet;
}

export interface EditableSheetContextValue<TSheet extends BaseSheet> extends SheetContextValue<TSheet> {
    update: (change: (sheet: TSheet) => TSheet) => void;
    updateInfo: (change: (info: TSheet["sheetInfo"]) => TSheet["sheetInfo"]) => void;
}

export const SheetContext = createContext<SheetContextValue | null>(null);

const useRequiredContext = <TValue>(context: Context<TValue | null>, name: string): TValue => {
    const value = useContext(context);
    if (!value) throw new Error(`No ${name} available`);
    return value;
};

export const useBaseSheet = (): SheetContextValue => useRequiredContext(SheetContext, "SheetContext");
// #endregion

// #region Game context
// Builds the typed context and hook of one game

export const createSheetContext = <TSheet extends BaseSheet>(name: string) => {
    const Context = createContext<EditableSheetContextValue<TSheet> | null>(null);
    const useSheetContext = (): EditableSheetContextValue<TSheet> => useRequiredContext(Context, name);
    return [Context, useSheetContext] as const;
};
// #endregion
