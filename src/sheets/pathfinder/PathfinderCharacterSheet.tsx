import SheetProvider from "@/sheets/common/SheetProvider";
import {createEmptyPathfinderSheet, PathfinderSheetContext} from "@/sheets/pathfinder/utils/pathfinderSheetContext";

// Placeholder: sheet UI not built yet
const PathfinderCharacterSheet = () => {
    return (
        <SheetProvider context={PathfinderSheetContext} createSheet={createEmptyPathfinderSheet}>
            <div>

            </div>
        </SheetProvider>
    );
};
export default PathfinderCharacterSheet;
