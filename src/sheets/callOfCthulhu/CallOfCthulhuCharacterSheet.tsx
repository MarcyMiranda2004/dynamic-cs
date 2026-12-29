import SheetProvider from "@/sheets/common/SheetProvider";
import {createEmptyCallOfCthulhuSheet, CallOfCthulhuSheetContext} from "@/sheets/callOfCthulhu/utils/callOfCthulhuSheetContext";

// Placeholder: sheet UI not built yet
const CallOfCthulhuCharacterSheet = () => {
    return (
        <SheetProvider context={CallOfCthulhuSheetContext} createSheet={createEmptyCallOfCthulhuSheet}>
            <div>

            </div>
        </SheetProvider>
    );
};
export default CallOfCthulhuCharacterSheet;
