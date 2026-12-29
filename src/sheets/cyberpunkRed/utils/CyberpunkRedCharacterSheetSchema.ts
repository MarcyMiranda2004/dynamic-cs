import type {BaseSheet, LabeledField} from "@/types/sheet";
import type {CyberwareSection} from "@/sheets/cyberpunkRed/utils/cyberpunkRedCyberware";
import type {NetrunnerSection} from "@/sheets/cyberpunkRed/utils/cyberpunkRedProgram";

// #region Stats
export interface Stats {
    int: number;
    ref: number;
    dex: number;
    tech: number;
    cool: number;
    will: number;
    luck: number;
    move: number;
    body: number;
    emp: number;
}

export type StatKey = keyof Stats;

export const STAT_LABELS: Record<StatKey, string> = {
    int: "INT",
    ref: "RIF",
    dex: "DES",
    tech: "TEC",
    cool: "CAR",
    will: "VOL",
    luck: "FOR",
    move: "VEL",
    body: "FIS",
    emp: "EMP",
};
// #endregion

// #region Skills
export interface SkillValue {
    level: number;
    stat: number; // linked stat value
    base: number; // level + stat
    specializations?: string[]; // sub-entries, e.g. languages
}

// Skill catalog: `multiplier` marks double cost skills
export const SKILL_DEFS = {
    // #region Artistic
    music: {label: "Musica", stat: "tech", group: "artistic", slots: 2},
    acting: {label: "Recitare", stat: "cool", group: "artistic"},
    // #endregion

    // #region Attention
    concentration: {label: "Concentrazione", stat: "will", group: "attention"},
    lipReading: {label: "Leggere le Labbra", stat: "int", group: "attention"},
    hideAndSearch: {label: "Nascondere/Trovare Oggetti", stat: "int", group: "attention"},
    perception: {label: "Percezione", stat: "int", group: "attention"},
    tracking: {label: "Seguire Tracce", stat: "int", group: "attention"},
    // #endregion

    // #region Ranged combat
    heavyWeapons: {label: "Armi Pesanti", stat: "ref", group: "ranged", multiplier: 2},
    shoulderArms: {label: "Armi a Spalla", stat: "ref", group: "ranged"},
    autofire: {label: "Fuoco Automatico", stat: "ref", group: "ranged", multiplier: 2},
    handgun: {label: "Pistole", stat: "ref", group: "ranged"},
    bow: {label: "Tiro con l'Arco", stat: "ref", group: "ranged"},
    // #endregion

    // #region Melee combat
    meleeWeapons: {label: "Armi da Mischia", stat: "dex", group: "melee"},
    martialArts: {label: "Arti Marziali", stat: "dex", group: "melee", multiplier: 2},
    evasion: {label: "Elusione", stat: "dex", group: "melee"},
    brawling: {label: "Rissa", stat: "dex", group: "melee"},
    // #endregion

    // #region Control
    riding: {label: "Cavalcare", stat: "ref", group: "control"},
    drive: {label: "Guidare", stat: "ref", group: "control"},
    aircraftPilot: {label: "Pilotare Aeromobili", stat: "ref", group: "control", multiplier: 2},
    boatPilot: {label: "Pilotare Imbarcazioni", stat: "ref", group: "control"},
    // #endregion

    // #region Physical
    athletics: {label: "Atletica", stat: "dex", group: "physical"},
    contortionism: {label: "Contorsionismo", stat: "dex", group: "physical"},
    dance: {label: "Danza", stat: "dex", group: "physical"},
    stealth: {label: "Furtività", stat: "dex", group: "physical"},
    resistTorture: {label: "Resistere a Tortura/Droghe", stat: "will", group: "physical"},
    endurance: {label: "Tempra", stat: "will", group: "physical"},
    // #endregion

    // #region Education
    animalHandling: {label: "Allevamento", stat: "int", group: "education"},
    archivist: {label: "Archivistica", stat: "int", group: "education"},
    bureaucracy: {label: "Burocrazia", stat: "int", group: "education"},
    business: {label: "Business", stat: "int", group: "education"},
    composition: {label: "Comporre", stat: "int", group: "education"},
    streetKnowledge: {label: "Conoscenza della Zona", stat: "int", group: "education", slots: 3},
    accounting: {label: "Contabilità", stat: "int", group: "education"},
    criminology: {label: "Criminologia", stat: "int", group: "education"},
    cryptography: {label: "Crittografia", stat: "int", group: "education"},
    deduction: {label: "Deduzione", stat: "int", group: "education"},
    gambling: {label: "Gioco d'Azzardo", stat: "int", group: "education"},
    education: {label: "Istruzione", stat: "int", group: "education"},
    language: {label: "Linguaggio", stat: "int", group: "education", slots: 3},
    science: {label: "Scienza", stat: "int", group: "education", slots: 2},
    survival: {label: "Survivalismo", stat: "int", group: "education"},
    tactics: {label: "Tattica", stat: "int", group: "education"},
    // #endregion

    // #region Social
    trading: {label: "Commercio", stat: "cool", group: "social"},
    conversation: {label: "Conversazione", stat: "emp", group: "social"},
    bribery: {label: "Corrompere", stat: "cool", group: "social"},
    personalCare: {label: "Cura della Persona", stat: "cool", group: "social"},
    wardrobeAndStyle: {label: "Guardaroba e Stile", stat: "cool", group: "social"},
    interrogation: {label: "Interrogatorio", stat: "cool", group: "social"},
    persuasion: {label: "Persuasione", stat: "cool", group: "social"},
    cunning: {label: "Scaltrezza", stat: "cool", group: "social"},
    sensitivity: {label: "Sensibilità", stat: "emp", group: "social"},
    // #endregion

    // #region Technical
    fineArts: {label: "Belle Arti", stat: "tech", group: "technical"},
    pickpocket: {label: "Borseggiare", stat: "tech", group: "technical"},
    cybertech: {label: "Cybertecnologia", stat: "tech", group: "technical"},
    demolition: {label: "Demolizioni", stat: "tech", group: "technical", multiplier: 2},
    electronicsSecurity: {label: "Elettronica e Sicurezza", stat: "tech", group: "technical", multiplier: 2},
    forgery: {label: "Falsificare", stat: "tech", group: "technical"},
    photography: {label: "Fotografia", stat: "tech", group: "technical"},
    paramedic: {label: "Paramedico", stat: "tech", group: "technical", multiplier: 2},
    firstAid: {label: "Pronto Soccorso", stat: "tech", group: "technical"},
    lockpicking: {label: "Scassinare", stat: "tech", group: "technical"},
    aircraftTech: {label: "Tecnologia degli Aeromobili", stat: "tech", group: "technical"},
    weaponsTech: {label: "Tecnologia delle Armi", stat: "tech", group: "technical"},
    basicTech: {label: "Tecnologia di Base", stat: "tech", group: "technical"},
    boatTech: {label: "Tecnologia delle Imbarcazioni", stat: "tech", group: "technical"},
    groundVehicleTech: {label: "Tecnologia dei Veicoli Terrestri", stat: "tech", group: "technical"},
    // #endregion
} as const;

export type SkillKey = keyof typeof SKILL_DEFS;
export type Skills = Record<SkillKey, SkillValue>;
// #endregion

// #region Character and health
export interface CharacterInfo {
    playerName: string;
    alias: string;
    role: string;
    roleAbility: {name: string; rank: number};
    reputation: {
        points: number;
        reasons: string;
    };
    improvementPoints: number;
    notes: string;
    portraitUrl: string;
}

export interface Health {
    currentHitPoints: number;
    maxHitPoints: number;
    seriouslyWounded: number;
    deathSave: number;
    currentHumanity: number;
    maxHumanity: number;
    criticalInjuries: string;
    dependencies: string;
}
// #endregion

// #region Weapons and armor
export interface ArmorSlot {
    name: string;
    armorValue: number; // SP
    penalty: number; // meant for REF, DEX and MOVE
}

export interface Armor {
    head: ArmorSlot;
    body: ArmorSlot;
    shield: ArmorSlot;
}

export interface Weapon {
    name: string;
    damage: string; // e.g. "2d6"
    shots: string;
    rof: string; // rate of fire
    ammo: string; // e.g. "12 / 24"
    notes: string;
}
// #endregion

// #region Background
// Friend or tragic love story
export interface Relation {
    name: string;
    bond: string;
    details: string;
}

export interface Enemy {
    who: string;
    why: string;
    canTrigger: string;
    whatHappens: string;
}

export interface Background {
    originCulture: string;
    personality: string;
    clothingStyle: string;
    hairstyle: string;
    valuesMost: string;
    providesForOthers: string;
    personCaresMost: string;
    objectCaresMost: string;
    familyBackground: string;
    childhood: string;
    familyCrisis: string;
    lifeGoal: string;
    friends: Relation[];
    tragicLoveStories: Relation[];
    enemies: Enemy[];
    housing: string;
    rent: string;
    lifestyle: string;
    roleBackground: LabeledField[];
    description: string;
}
// #endregion

// #region Appearance
export interface Appearance {
    fashion: LabeledField[];
    physicalDescription: string;
}
// #endregion

// #region Equipment
export interface EquipmentItem {
    item: string;
    description: string;
    notes: string;
    image?: string; // optional URL
}

export interface Equipment {
    items: EquipmentItem[];
    money: number;
}
// #endregion

// #region Full sheet
// Cyberpunk RED game data, stored in sheetInfo
export interface CyberpunkRedSheetInfo {
    character: CharacterInfo;
    stats: Stats;
    statsBoost: Partial<Stats>;
    skills: Skills;
    health: Health;
    armor: Armor;
    weapons: Weapon[];
    background: Background;
    appearance: Appearance;
    equipment: Equipment;
    cyberware: CyberwareSection;
    netrunner: NetrunnerSection;
}

export type CyberpunkRedCharacterSheetSchema = BaseSheet<"cyberpunk-red", CyberpunkRedSheetInfo>;
// #endregion