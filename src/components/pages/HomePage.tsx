import {useNavigate} from "react-router-dom";
import type {User} from "firebase/auth";
import {ArrowRightIcon, PlusIcon, StarIcon, UploadIcon} from "lucide-react";
import PageHeader from "@/components/common/glass/PageHeader";
import SectionTitle from "@/components/common/glass/SectionTitle";
import EmptyState from "@/components/common/glass/EmptyState";
import CharacterCard from "@/components/characters/CharacterCard";
import ResumeCard from "@/components/home/ResumeCard";
import ArchiveCard from "@/components/home/ArchiveCard";
import IncompleteList from "@/components/home/IncompleteList";
import QuickStartGrid from "@/components/home/QuickStartGrid";
import {MOCK_CHARACTERS, MOCK_USER_DOC} from "@/mocks/mockData";
import type {CharacterSummary} from "@/types/characters";
import {getGame, type GameProps} from "@/types/games";
import {isDraft} from "@/utils/creationProgress";
import {formatLongDate, getGreeting} from "@/utils/dateFormat";
import {getDisplayName} from "@/utils/user";

const MAX_RECENT = 8;

const SORTED_CHARACTERS = [...MOCK_CHARACTERS].sort(
    (a, b) => Date.parse(b.lastUpdateAt) - Date.parse(a.lastUpdateAt),
);

const LATEST_CHARACTER: CharacterSummary | undefined = SORTED_CHARACTERS[0];
const RECENT_CHARACTERS = SORTED_CHARACTERS.slice(0, MAX_RECENT);
const DRAFT_COUNT = MOCK_CHARACTERS.filter(isDraft).length;
const FAVORITE_GAMES = MOCK_USER_DOC.favoriteSystems
    .map((gameSystem) => getGame(gameSystem))
    .filter((game): game is GameProps => game !== undefined);
const PENDING_COUNT = MOCK_CHARACTERS.filter((character) => character.syncState === "pending").length;

const buildSummary = (drafts: number, pending: number) => {
    if (drafts === 0 && pending === 0) return "Tutto in ordine: schede complete e sincronizzate.";

    const parts: string[] = [];
    if (drafts > 0) parts.push(drafts === 1 ? "1 bozza da completare" : `${drafts} bozze da completare`);
    if (pending > 0) parts.push(pending === 1 ? "1 scheda in attesa di sincronizzazione" : `${pending} schede in attesa di sincronizzazione`);

    return `Hai ${parts.join(" e ")}.`;
};

const SUMMARY = buildSummary(DRAFT_COUNT, PENDING_COUNT);

interface HomePageProps {
    user: User | null;
}

const HomePage = ({user}: HomePageProps) => {
    const navigate = useNavigate();

    const openSheet = (character: CharacterSummary) => navigate(`/sheets/${character.gameSystem}`);
    const startSheet = (game: GameProps) => navigate(`/sheets/${game.gameSystem}`);

    return (
        <div className="dcs-page">
            <PageHeader
                eyebrow={formatLongDate()}
                title={`${getGreeting()}, ${getDisplayName(user)}.`}
                description={SUMMARY}
                actions={
                    <div className="flex w-full gap-3 sm:w-auto">
                        <button type="button" className="dcs-btn dcs-btn-ghost flex-1 sm:flex-none">
                            <UploadIcon size={16} aria-hidden="true" />
                            Importa Scheda
                        </button>

                        <button type="button" onClick={() => navigate("/sheets")} className="dcs-btn dcs-btn-primary flex-1 sm:flex-none">
                            <PlusIcon size={16} aria-hidden="true" />
                            Nuovo personaggio
                        </button>
                    </div>
                }
            />

            <div className="dcs-page-body">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
                    {LATEST_CHARACTER && <ResumeCard character={LATEST_CHARACTER} onOpen={openSheet} />}
                    <ArchiveCard characters={MOCK_CHARACTERS} />
                </div>

                <section className="grid min-w-0 gap-4">
                    <SectionTitle
                        title="Personaggi recenti"
                        action={
                            <button type="button" onClick={() => navigate("/characters")} className="dcs-chip">
                                Vedi tutti
                                <ArrowRightIcon size={14} aria-hidden="true" />
                            </button>
                        }
                    />

                    <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4">
                        {RECENT_CHARACTERS.map((character) => (
                            <CharacterCard
                                key={character.id}
                                character={character}
                                variant="compact"
                                onOpen={openSheet}
                                className="w-[min(19rem,84vw)] shrink-0 snap-start sm:w-auto"
                            />
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <section className="grid min-w-0 content-start gap-4">
                        <SectionTitle title="Da completare" />
                        <IncompleteList characters={MOCK_CHARACTERS} onOpen={openSheet} />
                    </section>

                    <section className="grid min-w-0 content-start gap-4">
                        <div className="grid gap-1">
                            <SectionTitle
                                title="Creazione rapida"
                                action={
                                    <button type="button" onClick={() => navigate("/sheets")} className="dcs-chip">
                                        Tutti i sistemi
                                        <ArrowRightIcon size={14} aria-hidden="true" />
                                    </button>
                                }
                            />
                            <p className="text-sm text-(--text)/60">I tuoi sistemi preferiti, pronti per una nuova scheda.</p>
                        </div>

                        {FAVORITE_GAMES.length > 0 ? (
                            <QuickStartGrid games={FAVORITE_GAMES} onSelect={startSheet} />
                        ) : (
                            <EmptyState
                                icon={<StarIcon size={20} aria-hidden="true" />}
                                title="Nessun sistema preferito"
                                description="Segna i tuoi sistemi con la stella nella pagina Schede."
                                action={
                                    <button type="button" onClick={() => navigate("/sheets")} className="dcs-btn dcs-btn-ghost">
                                        Vai alle schede
                                    </button>
                                }
                            />
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};
export default HomePage;
