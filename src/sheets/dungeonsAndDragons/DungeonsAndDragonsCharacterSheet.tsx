import SheetProvider from "@/sheets/common/SheetProvider";
import {createEmptyDungeonsAndDragonsSheet, DungeonsAndDragonsSheetContext} from "@/sheets/dungeonsAndDragons/utils/dungeonsAndDragonsSheetContext";

// Placeholder: sheet UI not built yet
const DungeonsAndDragonsCharacterSheet = () => {
    return (
        <SheetProvider context={DungeonsAndDragonsSheetContext} createSheet={createEmptyDungeonsAndDragonsSheet}>
            <div>

            </div>
        </SheetProvider>
    );
};
export default DungeonsAndDragonsCharacterSheet;
