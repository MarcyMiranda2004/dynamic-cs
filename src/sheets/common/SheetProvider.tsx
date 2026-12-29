import {useCallback, useMemo, useState, type Context, type ReactNode} from "react";
import {SheetContext, type EditableSheetContextValue} from "@/sheets/common/sheetContext";
import type {BaseSheet} from "@/types/sheet";

interface SheetProviderProps<TSheet extends BaseSheet> {
    context: Context<EditableSheetContextValue<TSheet> | null>;
    createSheet: () => TSheet;
    derive?: (sheet: TSheet) => TSheet; // recomputes derived values
    children: ReactNode;
}

// Holds the sheet in memory (not saved yet) and feeds the base and game contexts
const SheetProvider = <TSheet extends BaseSheet>({
    context: GameContext,
    createSheet,
    derive,
    children,
}: SheetProviderProps<TSheet>) => {
    const [sheet, setSheet] = useState<TSheet>(createSheet);

    const update = useCallback(
        (change: (sheet: TSheet) => TSheet) => {
            setSheet((previous) => {
                const next = {...change(previous), lastUpdateAt: new Date().toISOString()};
                return derive ? derive(next) : next;
            });
        },
        [derive]
    );

    const updateInfo = useCallback(
        (change: (info: TSheet["sheetInfo"]) => TSheet["sheetInfo"]) => {
            update((previous) => ({...previous, sheetInfo: change(previous.sheetInfo)}));
        },
        [update]
    );

    const value = useMemo(() => ({sheet, update, updateInfo}), [sheet, update, updateInfo]);

    return (
        <SheetContext value={value}>
            <GameContext value={value}>{children}</GameContext>
        </SheetContext>
    );
};
export default SheetProvider;
