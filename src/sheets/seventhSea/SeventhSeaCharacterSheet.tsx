import SheetProvider from "@/sheets/common/SheetProvider";
import {createEmptySeventhSeaSheet, SeventhSeaSheetContext} from "@/sheets/seventhSea/utils/seventhSeaSheetContext";

// Placeholder: sheet UI not built yet
const SeventhSeaCharacterSheet = () => {
    return (
        <SheetProvider context={SeventhSeaSheetContext} createSheet={createEmptySeventhSeaSheet}>
            <div>

            </div>
        </SheetProvider>
    );
};
export default SeventhSeaCharacterSheet;
