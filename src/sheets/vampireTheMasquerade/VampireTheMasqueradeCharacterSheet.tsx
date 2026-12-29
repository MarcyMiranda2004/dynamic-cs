import SheetProvider from "@/sheets/common/SheetProvider";
import {createEmptyVampireTheMasqueradeSheet, VampireTheMasqueradeSheetContext} from "@/sheets/vampireTheMasquerade/utils/vampireTheMasqueradeSheetContext";

// Placeholder: sheet UI not built yet
const VampireTheMasqueradeCharacterSheet = () => {
    return (
        <SheetProvider context={VampireTheMasqueradeSheetContext} createSheet={createEmptyVampireTheMasqueradeSheet}>
            <div>

            </div>
        </SheetProvider>
    );
};
export default VampireTheMasqueradeCharacterSheet;
