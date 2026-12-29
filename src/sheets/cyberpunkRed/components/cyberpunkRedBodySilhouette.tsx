import type {KeyboardEvent} from "react";
import {BODY_PATH, BODY_VIEWBOX} from "@/sheets/cyberpunkRed/utils/cyberpunkRedBodyOutline";
import {getCyberwareGroup, type CyberwareKey} from "@/sheets/cyberpunkRed/utils/cyberpunkRedCyberware";
import {useCyberpunkRedSheet} from "@/sheets/cyberpunkRed/utils/cyberpunkRedSheetContext";
import {BODY_ZONES, type BodyZoneId} from "@/sheets/cyberpunkRed/utils/cyberpunkRedBodyZones";

// #region Geometry
// Symmetry axis: body center x in the 329 × 758 viewBox
const MIRROR_X = 331.1;

type Point = [number, number];

// Character's right arm and leg (left side of the image), traced from the silhouette
const RIGHT_ARM: Point[] = [
    [82, 100], [50, 100], [105, 100], [100, 205], [100, 200], [100, 300], [100, 300], [80, 360], [80, 350],
    [80, 380], [80, 380], [80, 370], [65, 360], [90, 400], [80, 500], [40, 500], [20, 500], [0, 400],
    [40, 340], [30, 350], [40, 340], [40, 340], [40, 340], [40, 300], [40, 300], [40, 300], [40, 280],
    [50, 250], [60, 220], [60, 180], [60, 200], [60, 200],
];

const RIGHT_LEG: Point[] = [
    [80, 390], [100, 480], [100, 480], [100, 500], [100, 550], [100, 540], [100, 650], [100, 680], [100, 680],
    [100, 700], [100, 700], [80, 780], [180, 760], [120, 780], [160, 720], [140, 750], [180, 750], [140, 680],
    [180, 620], [180, 600], [180, 550], [160, 480], [160, 480], [165, 390],
];

const TORSO_LEFT: Point[] = [[100, 105], [105, 100], [95, 390]];

const mirror = (points: Point[]): Point[] => points.map(([x, y]) => [MIRROR_X - x, y]);
const TORSO: Point[] = [...TORSO_LEFT, ...mirror(TORSO_LEFT).reverse()];
const toPoints = (points: Point[]) => points.map(([x, y]) => `${x},${y}`).join(" ");

// Round shapes: brain, ears and eyes
const BRAIN = {cx: 165.5, cy: 28, rx: 20, ry: 10};
const EAR_RIGHT = {cx: 128, cy: 72, rx: 12, ry: 15};
const EYE_RIGHT = {cx: 151, cy: 58, r: 7};

const mirrorX = (shape: {cx: number}) => ({...shape, cx: MIRROR_X - shape.cx});

const CLIP_ID = "cpr-body-clip";
const GLASS_ID = "cpr-body-glass";

// Path uses 10× units and a flipped Y axis; shared by the figure and the clip
const BODY_TRANSFORM = "translate(0,758) scale(0.1,-0.1)";
// #endregion

interface BodySilhouetteProps {
    selected: CyberwareKey | null;
    hovered: CyberwareKey | null;
    onSelect: (key: CyberwareKey) => void;
    onHover: (key: CyberwareKey | null) => void;
}

// Clickable body: each zone selects a cyberware category
const BodySilhouette = ({selected, hovered, onSelect, onHover}: BodySilhouetteProps) => {
    const {sheet} = useCyberpunkRedSheet();

    const zoneKey = (zone: BodyZoneId) => BODY_ZONES.find((z) => z.id === zone)!.key;
    const label = (zone: BodyZoneId) => BODY_ZONES.find((z) => z.id === zone)?.label ?? zone;

    // A zone is filled if its base component is installed or it holds an implant
    const hasCyberware = (key: CyberwareKey) => {
        const group = getCyberwareGroup(sheet.sheetInfo.cyberware, key);
        return (group.needsBase && group.installed) || group.used > 0;
    };

    // Props shared by all zones: accessibility, state and events
    const zoneProps = (zone: BodyZoneId) => {
        const key = zoneKey(zone);

        return {
            className: "cw-zone",
            role: "button" as const,
            tabIndex: 0,
            "aria-label": label(zone),
            "aria-pressed": selected === key,
            "data-has": hasCyberware(key),
            "data-hover": hovered === key,
            "data-selected": selected === key,
            clipPath: `url(#${CLIP_ID})`,
            onClick: () => onSelect(key),
            onMouseEnter: () => onHover(key),
            onMouseLeave: () => onHover(null),
            onKeyDown: (event: KeyboardEvent<SVGElement>) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(key);
                }
            },
        };
    };

    return (
        <svg viewBox={BODY_VIEWBOX} role="group" aria-label="Corpo: scegli una parte per il cyberware">
            <defs>
                <linearGradient id={GLASS_ID} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="var(--color-cpr-glow, #ff5a60)" stopOpacity=".4"/>
                    <stop offset=".55" stopColor="var(--color-cpr-red, #d7262e)" stopOpacity=".17"/>
                    <stop offset="1" stopColor="var(--color-cpr-red-deep, #7a1116)" stopOpacity=".1"/>
                </linearGradient>

                <clipPath id={CLIP_ID}>
                    <path d={BODY_PATH} transform={BODY_TRANSFORM}/>
                </clipPath>
            </defs>

            {/* The body stays lit, only the zones dim */}
            <path d={BODY_PATH} transform={BODY_TRANSFORM} className="cw-outline" fill={`url(#${GLASS_ID})`}/>

            <polygon points={toPoints(TORSO)} {...zoneProps("torso")}>
                <title>{label("torso")}</title>
            </polygon>

            {/* Limbs */}
            <polygon points={toPoints(RIGHT_ARM)} {...zoneProps("right-arm")}>
                <title>{label("right-arm")}</title>
            </polygon>

            <polygon points={toPoints(mirror(RIGHT_ARM))} {...zoneProps("left-arm")}>
                <title>{label("left-arm")}</title>
            </polygon>

            <polygon points={toPoints(RIGHT_LEG)} {...zoneProps("right-leg")}>
                <title>{label("right-leg")}</title>
            </polygon>

            <polygon points={toPoints(mirror(RIGHT_LEG))} {...zoneProps("left-leg")}>
                <title>{label("left-leg")}</title>
            </polygon>

            {/* Head: drawn last, so an eye click wins over the zones below */}
            <ellipse {...BRAIN} {...zoneProps("brain")}>
                <title>{label("brain")}</title>
            </ellipse>

            <ellipse {...EAR_RIGHT} {...zoneProps("right-ear")}>
                <title>{label("right-ear")}</title>
            </ellipse>

            <ellipse {...mirrorX(EAR_RIGHT)} {...zoneProps("left-ear")}>
                <title>{label("left-ear")}</title>
            </ellipse>

            <circle {...EYE_RIGHT} {...zoneProps("right-eye")}>
                <title>{label("right-eye")}</title>
            </circle>

            <circle {...mirrorX(EYE_RIGHT)} {...zoneProps("left-eye")}>
                <title>{label("left-eye")}</title>
            </circle>
        </svg>
    );
};
export default BodySilhouette;
