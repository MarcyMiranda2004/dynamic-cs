import {PlusIcon} from "lucide-react";
import GlassTile from "@/components/common/glass/GlassTile";
import type {GameProps} from "@/types/games";

interface QuickStartTileProps {
    game: GameProps;
    onClick: (game: GameProps) => void;
}

const QuickStartTile = ({game, onClick}: QuickStartTileProps) => (
    <GlassTile
        as="button"
        interactive
        accent={game.accent}
        onClick={() => onClick(game)}
        className="flex flex-col overflow-hidden p-0"
    >
        <span className="block [mask-image:linear-gradient(to_bottom,#000_40%,transparent)]">
            <img src={game.coverCard} alt={game.label} loading="lazy" className="block h-20 w-full object-cover" />
        </span>

        <span className="grid min-w-0 gap-0.5 p-3">
            <span className="truncate text-sm font-bold">{game.shortLabel}</span>
            <span className="flex items-center gap-1 text-xs text-(--text)/60">
                <PlusIcon size={12} aria-hidden="true" />
                Nuova scheda
            </span>
        </span>
    </GlassTile>
);
export default QuickStartTile;
