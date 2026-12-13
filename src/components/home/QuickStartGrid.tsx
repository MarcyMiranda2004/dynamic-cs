import QuickStartTile from "@/components/home/QuickStartTile";
import type {GameProps} from "@/types/games";

interface QuickStartGridProps {
    games: GameProps[];
    onSelect: (game: GameProps) => void;
}

const QuickStartGrid = ({games, onSelect}: QuickStartGridProps) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {games.map((game) => (
            <QuickStartTile key={game.key} game={game} onClick={onSelect} />
        ))}
    </div>
);
export default QuickStartGrid;
