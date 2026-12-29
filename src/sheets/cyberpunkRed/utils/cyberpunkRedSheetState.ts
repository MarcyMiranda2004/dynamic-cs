import type {LabeledField} from "@/types/sheet";
import {createBaseSheet} from "@/sheets/common/createBaseSheet";
import {createEmptyCells} from "@/sheets/cyberpunkRed/utils/cyberpunkRedCyberware";
import {
    SKILL_DEFS,
    type CyberpunkRedCharacterSheetSchema,
    type SkillKey,
    type Skills,
} from "@/sheets/cyberpunkRed/utils/CyberpunkRedCharacterSheetSchema";

export type Sheet = CyberpunkRedCharacterSheetSchema;

// #region Default fields
// Starting role background and fashion fields; the user can add more
export const DEFAULT_ROLE_FIELDS: LabeledField[] = [
    {label: "Tipo", value: ""},
    {label: "Partner", value: ""},
    {label: "Postazione", value: ""},
    {label: "Clienti", value: ""},
    {label: "Programmi", value: ""},
    {label: "Chi mi ha preso di mira", value: ""},
];

export const DEFAULT_FASHION_FIELDS: LabeledField[] = [
    {label: "Sopra", value: ""},
    {label: "Sotto", value: ""},
    {label: "Giacca", value: ""},
    {label: "Occhiali", value: ""},
    {label: "Cappello", value: ""},
    {label: "Gioielli", value: ""},
    {label: "Altri accessori", value: ""},
];
// #endregion

// #region Derived values
// Skill stat and base depend on stats, so recompute them on every change
export const withDerivedSkills = (sheet: Sheet): Sheet => {
    const {sheetInfo} = sheet;
    const skills = Object.fromEntries(
        (Object.keys(SKILL_DEFS) as SkillKey[]).map((key) => {
            const current = sheetInfo.skills[key];
            const stat = sheetInfo.stats[SKILL_DEFS[key].stat];
            return [key, {...current, stat, base: current.level + stat}];
        })
    ) as Skills;

    return {...sheet, sheetInfo: {...sheetInfo, skills}};
};
// #endregion

// #region Empty sheet

export const createEmptySheet = (): Sheet => {
    const skills = Object.fromEntries(
        (Object.keys(SKILL_DEFS) as SkillKey[]).map((key) => [key, {level: 0, stat: 0, base: 0}])
    ) as Skills;

    return withDerivedSkills(createBaseSheet("cyberpunk-red", {
        character: {
            playerName: "",
            alias: "",
            role: "",
            roleAbility: {name: "", rank: 0},
            reputation: {points: 0, reasons: ""},
            improvementPoints: 0,
            notes: "",
            portraitUrl: "",
        },
        stats: {int: 0, ref: 0, dex: 0, tech: 0, cool: 0, will: 0, luck: 0, move: 0, body: 0, emp: 0},
        statsBoost: {},
        skills,
        health: {
            currentHitPoints: 0,
            maxHitPoints: 0,
            seriouslyWounded: 0,
            deathSave: 0,
            currentHumanity: 0,
            maxHumanity: 0,
            criticalInjuries: "",
            dependencies: "",
        },
        armor: {
            head: {name: "", armorValue: 0, penalty: 0},
            body: {name: "", armorValue: 0, penalty: 0},
            shield: {name: "", armorValue: 0, penalty: 0},
        },
        weapons: [],
        background: {
            originCulture: "",
            personality: "",
            clothingStyle: "",
            hairstyle: "",
            valuesMost: "",
            providesForOthers: "",
            personCaresMost: "",
            objectCaresMost: "",
            familyBackground: "",
            childhood: "",
            familyCrisis: "",
            lifeGoal: "",
            friends: [],
            tragicLoveStories: [],
            enemies: [],
            housing: "",
            rent: "",
            lifestyle: "",
            description: "",
            roleBackground: DEFAULT_ROLE_FIELDS.map((field) => ({...field})),
        },
        appearance: {
            fashion: DEFAULT_FASHION_FIELDS.map((field) => ({...field})),
            physicalDescription: "",
        },
        equipment: {items: [], money: 0},
        cyberware: {
            cyberAudioSystem: {installed: false, cells: createEmptyCells("cyberAudioSystem")},
            rightCyberEye: {installed: false, cells: createEmptyCells("rightCyberEye")},
            leftCyberEye: {installed: false, cells: createEmptyCells("leftCyberEye")},
            neuralLink: {installed: false, cells: createEmptyCells("neuralLink")},
            rightCyberArm: {installed: false, cells: createEmptyCells("rightCyberArm")},
            leftCyberArm: {installed: false, cells: createEmptyCells("leftCyberArm")},
            rightCyberLeg: {installed: false, cells: createEmptyCells("rightCyberLeg")},
            leftCyberLeg: {installed: false, cells: createEmptyCells("leftCyberLeg")},
            internalImplants: {cells: createEmptyCells("internalImplants")},
            externalImplants: {cells: createEmptyCells("externalImplants")},
            fashionware: {cells: createEmptyCells("fashionware")},
            borgware: {cells: createEmptyCells("borgware")},
        },
        // Base cyberdeck has 7 slots
        netrunner: {
            deck: Array.from({length: 7}, (_, index) => ({slot: index + 1, program: null})),
        },
    }));
};
// #endregion
