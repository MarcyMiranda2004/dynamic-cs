import {ArrowRightIcon, StarIcon} from "lucide-react";
import GlassTile from "@/components/common/glass/GlassTile";
import Badge from "@/components/common/glass/Badge";
import {MOCK_CHARACTERS} from "@/mocks/mockData";
import type {GameProps} from "@/types/games";

const STRETCHED_BUTTON = "cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-(--dcs-neon)";
const FAVORITE_BUTTON = "absolute top-3 right-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full border border-(--tile-border) bg-(--bg)/70 transition-colors hover:bg-(--bg)/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--dcs-neon)";

const formatCount = (count: number) => {
    if (count === 0) return "Nessun personaggio";
    if (count === 1) return "1 personaggio";
    return `${count} personaggi`;
};

const countCharacters = (gameSystem: string) =>
    MOCK_CHARACTERS.filter((character) => character.gameSystem === gameSystem).length;

interface SystemCoverCardProps {
    game: GameProps;
    isFavorite: boolean;
    onClick?: (game: GameProps) => void;
    onToggleFavorite?: (game: GameProps) => void;
    className?: string;
}

const SystemCoverCard = ({game, isFavorite, onClick, onToggleFavorite, className = ""}: SystemCoverCardProps) => (
    <GlassTile as="article" interactive accent={game.accent} className={`group flex flex-col p-0 ${className}`}>
        <div className="relative block overflow-hidden mask-[linear-gradient(to_bottom,#000_50%,transparent)]">
            <img
                src={game.coverCard}
                alt=""
                loading="lazy"
                className="block h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
        </div>

        <button
            type="button"
            aria-pressed={isFavorite}
            aria-label={isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
            onClick={() => onToggleFavorite?.(game)}
            className={FAVORITE_BUTTON}
        >
            <StarIcon size={16} aria-hidden="true" className={isFavorite ? "fill-current text-amber-400" : "text-(--text)/70"} />
        </button>

        <div className="grid gap-3 p-4 sm:p-5">
            <div className="grid gap-1">
                <p className="dcs-eyebrow">{game.shortLabel}</p>
                <h2 className="dcs-display text-xl">
                    <button type="button" onClick={() => onClick?.(game)} className={STRETCHED_BUTTON}>
                        {game.label}
                    </button>
                </h2>
            </div>

            <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-(--text)/60">{formatCount(countCharacters(game.gameSystem))}</span>
                <Badge color={game.accent}>
                    Crea
                    <ArrowRightIcon size={12} aria-hidden="true" />
                </Badge>
            </div>
        </div>
    </GlassTile>
);
export default SystemCoverCard;
