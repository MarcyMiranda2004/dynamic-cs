import {StarIcon} from "lucide-react";
import GlassTile from "@/components/common/glass/GlassTile";
import Badge from "@/components/common/glass/Badge";
import CreationProgressBar from "@/components/characters/CreationProgressBar";
import CharacterAvatar from "@/components/characters/CharacterAvatar";
import SyncStatus from "@/components/characters/SyncStatus";
import type {CharacterSummary} from "@/types/characters";
import {getGame} from "@/types/games";
import {DRAFT_COLOR} from "@/utils/characterMeta";
import {formatRelativeTime} from "@/utils/dateFormat";
import {isDraft} from "@/utils/creationProgress";

const STRETCHED_BUTTON = "cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-(--dcs-neon)";
const FALLBACK_ACCENT = "#9aa1ad";

interface CharacterCardProps {
    character: CharacterSummary;
    variant?: "compact" | "detailed";
    onOpen?: (character: CharacterSummary) => void;
    onToggleFavorite?: (character: CharacterSummary) => void;
    className?: string;
}

const CharacterCard = ({character, variant = "compact", onOpen, onToggleFavorite, className = ""}: CharacterCardProps) => {
    const game = getGame(character.gameSystem);
    const accent = game?.accent ?? FALLBACK_ACCENT;
    const systemLine = `${game?.shortLabel ?? character.gameSystem} · ${character.subtitle}`;
    const titleSize = variant === "detailed" ? "text-lg" : "text-base";

    const title = (
        <h3 className={`truncate font-bold ${titleSize}`}>
            <button type="button" onClick={() => onOpen?.(character)} className={STRETCHED_BUTTON}>
                {character.name}
            </button>
        </h3>
    );

    if (variant === "compact") {
        return (
            <GlassTile as="article" interactive accent={accent} className={`flex items-center gap-4 p-4 ${className}`}>
                <CharacterAvatar name={character.name} accent={accent} size="md" />

                <div className="min-w-0 flex-1">
                    {title}
                    <p className="truncate text-xs text-(--text)/60">{systemLine}</p>
                    <SyncStatus state={character.syncState} className="mt-1.5" />
                </div>

                {isDraft(character) && <Badge color={DRAFT_COLOR} className="shrink-0 self-start">Bozza</Badge>}
            </GlassTile>
        );
    }

    return (
        <GlassTile as="article" interactive accent={accent} className={`flex flex-col gap-4 p-5 ${className}`}>
            <div className="flex items-start gap-4">
                <CharacterAvatar name={character.name} accent={accent} size="lg" />

                <div className="min-w-0 flex-1">
                    {title}
                    <p className="truncate text-sm text-(--text)/60">{systemLine}</p>
                </div>

                <div className="relative z-10 flex shrink-0 items-center gap-2">
                    {isDraft(character) && <Badge color={DRAFT_COLOR}>Bozza</Badge>}

                    <button
                        type="button"
                        aria-pressed={character.isFavorite}
                        aria-label={character.isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
                        onClick={() => onToggleFavorite?.(character)}
                        className="grid size-8 cursor-pointer place-items-center rounded-full text-(--text)/55 transition-colors hover:bg-(--text)/10 hover:text-(--text) focus-visible:outline-2 focus-visible:outline-(--dcs-neon) aria-pressed:text-amber-400"
                    >
                        <StarIcon size={16} className={character.isFavorite ? "fill-current" : ""} />
                    </button>
                </div>
            </div>

            <CreationProgressBar progress={character.progress} accent={accent} />

            <div className="mt-auto flex items-center justify-between gap-3">
                <SyncStatus state={character.syncState} />
                <span className="text-xs text-(--text)/55">{formatRelativeTime(character.lastUpdateAt)}</span>
            </div>
        </GlassTile>
    );
};
export default CharacterCard;
