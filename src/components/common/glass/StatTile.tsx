import type {ReactNode} from "react";
import GlassTile from "@/components/common/glass/GlassTile";

interface StatTileProps {
    label: string;
    value: ReactNode;
    accent?: string;
    hint?: string;
    className?: string;
}

const StatTile = ({label, value, accent, hint, className = ""}: StatTileProps) => (
    <GlassTile accent={accent} className={`flex flex-col justify-between gap-3 p-4 sm:p-5 ${className}`}>
        <p className="dcs-eyebrow">{label}</p>

        <div>
            <p className="dcs-display text-4xl tabular-nums sm:text-5xl">{value}</p>
            {hint && <p className="mt-1 text-xs text-(--text)/55">{hint}</p>}
        </div>
    </GlassTile>
);
export default StatTile;
