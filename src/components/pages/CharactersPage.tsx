import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {PlusIcon, SearchXIcon} from "lucide-react";
import PageHeader from "@/components/common/glass/PageHeader";
import SearchField from "@/components/common/glass/SearchField";
import FilterChips, {type ChipOption} from "@/components/common/glass/FilterChips";
import EmptyState from "@/components/common/glass/EmptyState";
import SegmentControl, {type SegmentOption} from "@/components/common/elements/SegmentControl";
import CharacterCard from "@/components/characters/CharacterCard";
import NewCharacterTile from "@/components/characters/NewCharacterTile";
import {MOCK_CHARACTERS} from "@/mocks/mockData";
import type {CharacterSummary} from "@/types/characters";
import {gamesSheets, getGame} from "@/types/games";
import {isDraft, progressRatio} from "@/utils/creationProgress";

type StatusFilter = "all" | "favorites" | "drafts" | "pending";
type SortKey = "recent" | "name" | "completion";

const ALL = "all";
const SYSTEM_COUNT = new Set(MOCK_CHARACTERS.map((character) => character.gameSystem)).size;

const SORT_OPTIONS: SegmentOption<SortKey>[] = [
    {value: "recent", label: "Recenti"},
    {value: "name", label: "Nome"},
    {value: "completion", label: "Progresso"},
];

const FILTERS_ROW_CLASS = "max-sm:-mx-4 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-4 max-sm:py-1";
const GRID_CLASS = "grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,24rem),1fr))]";

const describeTotals = (characters: number, systems: number) =>
    `${characters} ${characters === 1 ? "personaggio" : "personaggi"} in ${systems} ${systems === 1 ? "sistema" : "sistemi"}`;

const matchesQuery = (character: CharacterSummary, query: string) => {
    if (query === "") return true;

    const game = getGame(character.gameSystem);
    const haystack = [character.name, character.subtitle, game?.label ?? "", game?.shortLabel ?? ""].join(" ").toLowerCase();

    return haystack.includes(query);
};

const matchesStatus = (character: CharacterSummary, status: StatusFilter) => {
    if (status === "favorites") return character.isFavorite;
    if (status === "drafts") return isDraft(character);
    if (status === "pending") return character.syncState === "pending";
    return true;
};

const sortCharacters = (characters: CharacterSummary[], sort: SortKey) =>
    [...characters].sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name, "it");
        if (sort === "completion") return progressRatio(b.progress) - progressRatio(a.progress) || a.name.localeCompare(b.name, "it");
        return Date.parse(b.lastUpdateAt) - Date.parse(a.lastUpdateAt);
    });

const CharactersPage = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [system, setSystem] = useState<string>(ALL);
    const [status, setStatus] = useState<StatusFilter>("all");
    const [sort, setSort] = useState<SortKey>("recent");
    const [favorites, setFavorites] = useState<Record<string, boolean>>({});

    const characters = MOCK_CHARACTERS.map((character) => ({
        ...character,
        isFavorite: favorites[character.id] ?? character.isFavorite,
    }));

    const systemOptions: ChipOption<string>[] = [
        {value: ALL, label: "Tutti", count: characters.length},
        ...gamesSheets
            .map((game) => ({
                value: game.gameSystem,
                label: game.shortLabel,
                count: characters.filter((character) => character.gameSystem === game.gameSystem).length,
            }))
            .filter((option) => option.count > 0),
    ];

    const statusOptions: ChipOption<StatusFilter>[] = [
        {value: "all", label: "Tutti", count: characters.length},
        {value: "favorites", label: "Preferiti", count: characters.filter((character) => character.isFavorite).length},
        {value: "drafts", label: "Bozze", count: characters.filter((character) => isDraft(character)).length},
        {value: "pending", label: "Da sincronizzare", count: characters.filter((character) => character.syncState === "pending").length},
    ];

    const query = search.trim().toLowerCase();
    const visible = sortCharacters(
        characters.filter(
            (character) =>
                (system === ALL || character.gameSystem === system) &&
                matchesStatus(character, status) &&
                matchesQuery(character, query),
        ),
        sort,
    );

    const resetFilters = () => {
        setSearch("");
        setSystem(ALL);
        setStatus("all");
    };

    const toggleFavorite = (character: CharacterSummary) =>
        setFavorites((current) => ({...current, [character.id]: !character.isFavorite}));

    return (
        <div className="dcs-page">
            <PageHeader
                eyebrow="Archivio"
                title="Personaggi"
                description={describeTotals(MOCK_CHARACTERS.length, SYSTEM_COUNT)}
                actions={
                    <button type="button" onClick={() => navigate("/sheets")} className="dcs-btn dcs-btn-primary max-sm:w-full">
                        <PlusIcon size={16} aria-hidden="true" />
                        Nuovo personaggio
                    </button>
                }
            />

            <div className="dcs-page-body">
                <div className="grid min-w-0 grid-cols-1 gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <SearchField
                            value={search}
                            onChange={setSearch}
                            placeholder="Cerca per nome o sistema..."
                            label="Cerca personaggio"
                            className="w-full sm:max-w-sm"
                        />

                        <div className="flex flex-wrap items-center gap-3">
                            <span aria-hidden="true" className="dcs-eyebrow max-sm:hidden">Ordina per</span>
                            <SegmentControl<SortKey> label="Ordina per" options={SORT_OPTIONS} value={sort} onChange={setSort} />
                        </div>
                    </div>

                    <div className="grid min-w-0 grid-cols-1 gap-2">
                        <p aria-hidden="true" className="dcs-eyebrow">Sistema</p>
                        <FilterChips<string> label="Sistema" options={systemOptions} value={system} onChange={setSystem} className={FILTERS_ROW_CLASS} />
                    </div>

                    <div className="grid min-w-0 grid-cols-1 gap-2">
                        <p aria-hidden="true" className="dcs-eyebrow">Stato</p>
                        <FilterChips<StatusFilter> label="Stato" options={statusOptions} value={status} onChange={setStatus} className={FILTERS_ROW_CLASS} />
                    </div>
                </div>

                <section aria-label="Elenco personaggi">
                    <p role="status" className="sr-only">{describeTotals(visible.length, new Set(visible.map((character) => character.gameSystem)).size)}</p>

                    {visible.length === 0 ? (
                        <EmptyState
                            icon={<SearchXIcon size={20} aria-hidden="true" />}
                            title="Nessun personaggio trovato"
                            description="Prova a cambiare la ricerca o i filtri selezionati per vedere più risultati."
                            action={
                                <button type="button" onClick={resetFilters} className="dcs-btn dcs-btn-ghost">
                                    Azzera filtri
                                </button>
                            }
                        />
                    ) : (
                        <div className={GRID_CLASS}>
                            {visible.map((character) => (
                                <CharacterCard
                                    key={character.id}
                                    character={character}
                                    variant="detailed"
                                    onOpen={(selected) => navigate(`/sheets/${selected.gameSystem}`)}
                                    onToggleFavorite={toggleFavorite}
                                />
                            ))}

                            <NewCharacterTile onClick={() => navigate("/sheets")} />
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};
export default CharactersPage;
