import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {StarIcon} from "lucide-react";
import PageHeader from "@/components/common/glass/PageHeader";
import FilterChips, {type ChipOption} from "@/components/common/glass/FilterChips";
import EmptyState from "@/components/common/glass/EmptyState";
import SystemCoverCard from "@/components/sheets/SystemCoverCard";
import {MOCK_USER_DOC} from "@/mocks/mockData";
import {gamesSheets} from "@/types/games";
import type {GameProps} from "@/types/games";

type SystemFilter = "all" | "favorites";

const FILTERS_ROW_CLASS = "max-sm:-mx-4 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-4 max-sm:py-1";
const GRID_CLASS = "grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,22rem),1fr))]";

const SheetsPage = () => {
    const navigate = useNavigate();
    const [favoriteSystems, setFavoriteSystems] = useState<string[]>(MOCK_USER_DOC.favoriteSystems);
    const [filter, setFilter] = useState<SystemFilter>("all");

    const isFavorite = (game: GameProps) => favoriteSystems.includes(game.gameSystem);

    const favoriteCount = gamesSheets.filter(isFavorite).length;

    const filterOptions: ChipOption<SystemFilter>[] = [
        {value: "all", label: "Tutti", count: gamesSheets.length},
        {value: "favorites", label: "Preferiti", count: favoriteCount},
    ];

    const visible = filter === "favorites" ? gamesSheets.filter(isFavorite) : gamesSheets;

    const handleSelect = (game: GameProps) => navigate(`/sheets/${game.gameSystem}`);

    const toggleFavorite = (game: GameProps) =>
        setFavoriteSystems((current) =>
            current.includes(game.gameSystem)
                ? current.filter((gameSystem) => gameSystem !== game.gameSystem)
                : [...current, game.gameSystem],
        );

    return (
        <div className="dcs-page">
            <PageHeader
                eyebrow="Sistemi di gioco"
                title="Schede"
                description="Scegli un sistema per creare un nuovo personaggio. Con la stella lo aggiungi alla Creazione rapida."
            />

            <div className="dcs-page-body">
                <FilterChips<SystemFilter> label="Filtra sistemi" options={filterOptions} value={filter} onChange={setFilter} className={FILTERS_ROW_CLASS} />

                {visible.length === 0 ? (
                    <EmptyState
                        icon={<StarIcon size={20} aria-hidden="true" />}
                        title="Nessun sistema preferito"
                        description="Tocca la stella su un sistema per aggiungerlo alla Creazione rapida in Home."
                    />
                ) : (
                    <div className={GRID_CLASS}>
                        {visible.map((game) => (
                            <SystemCoverCard
                                key={game.key}
                                game={game}
                                isFavorite={isFavorite(game)}
                                onClick={handleSelect}
                                onToggleFavorite={toggleFavorite}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
export default SheetsPage;
