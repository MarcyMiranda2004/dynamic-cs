import {CloudCheckIcon, CloudUploadIcon, RefreshCwIcon} from "lucide-react";
import GlassTile from "@/components/common/glass/GlassTile";
import type {CharacterSummary} from "@/types/characters";

const PENDING_ACCENT = "#ffbf3f";
const SYNCED_ACCENT = "#b6f26b";

const formatPending = (count: number) => (count === 1 ? "1 scheda da sincronizzare" : `${count} schede da sincronizzare`);

interface ArchiveCardProps {
    characters: CharacterSummary[];
    onSync?: () => void;
}

const ArchiveCard = ({characters, onSync}: ArchiveCardProps) => {
    const pendingCount = characters.filter((character) => character.syncState === "pending").length;
    const hasPending = pendingCount > 0;
    const accent = hasPending ? PENDING_ACCENT : SYNCED_ACCENT;
    const StatusIcon = hasPending ? CloudUploadIcon : CloudCheckIcon;

    return (
        <GlassTile as="section" accent={accent} className="flex h-full flex-col gap-5 p-5 sm:p-6">
            <p className="dcs-eyebrow">Archivio</p>

            <div className="flex min-w-0 items-center gap-3">
                <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-xl"
                    style={{background: `color-mix(in srgb, ${accent} 18%, transparent)`, color: accent}}
                >
                    <StatusIcon size={20} />
                </span>

                <div className="min-w-0">
                    <p className="font-bold">{hasPending ? formatPending(pendingCount) : "Tutto sincronizzato"}</p>
                    <p className="text-xs text-(--text)/60">Le modifiche fatte offline vengono salvate appena torni online.</p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl bg-(--text)/5 px-4 py-3">
                <p className="text-sm text-(--text)/70">Personaggi nell'archivio</p>
                <p className="dcs-display text-2xl tabular-nums">{characters.length}</p>
            </div>

            <button type="button" onClick={onSync} className="dcs-btn dcs-btn-ghost mt-auto w-full">
                <RefreshCwIcon size={16} aria-hidden="true" />
                Sincronizza ora
            </button>
        </GlassTile>
    );
};
export default ArchiveCard;
