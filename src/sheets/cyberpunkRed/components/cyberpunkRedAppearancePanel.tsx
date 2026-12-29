import type {LabeledField} from "@/types/sheet";
import {useCyberpunkRedSheet} from "@/sheets/cyberpunkRed/utils/cyberpunkRedSheetContext";
import {DynamicFieldsSection, FieldsSection} from "@/components/common/fields/FieldsSection";

// Appearance tab: extendable fashion fields and physical description
const AppearancePanel = () => {
    const {sheet, updateInfo} = useCyberpunkRedSheet();
    const {appearance} = sheet.sheetInfo;

    const setFashion = (fashion: LabeledField[]) => updateInfo((s) => (
        {...s, appearance: {...s.appearance, fashion}}
    ));

    return (
        <div className="grid gap-3">
            <DynamicFieldsSection
                title="Moda"
                fields={appearance.fashion}
                onChange={setFashion}
                className="border-[3px]"
            />

            <FieldsSection
                title="Descrizione fisica"
                columnsClassName=""
                clampClassName="line-clamp-10"
                fields={[{
                    label: "Descrizione fisica",
                    value: appearance.physicalDescription,
                    onChange: (physicalDescription) => updateInfo(
                        (s) => ({...s, appearance: {...s.appearance, physicalDescription}})
                    ),
                }]}
            />
        </div>
    );
};
export default AppearancePanel;
