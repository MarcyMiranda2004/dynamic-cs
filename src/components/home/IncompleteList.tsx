import {ArrowRightIcon, CircleCheckIcon} from "lucide-react";
import GlassTile from "@/components/common/glass/GlassTile";
import EmptyState from "@/components/common/glass/EmptyState";
import CharacterAvatar from "@/components/characters/CharacterAvatar";
import CreationProgressBar from "@/components/characters/CreationProgressBar";
import type {CharacterSummary} from "@/types/characters";
import {getGame} from "@/types/games";
import {isDraft, progressRatio} from "@/utils/creationProgress";

const FALLBACK_ACCENT = "#9aa1ad";
const MAX_ITEMS = 4;

interface IncompleteListProps {
    characters: CharacterSummary[];
    onOpen: (character: CharacterSummary) => void;
}

const IncompleteList = ({characters, onOpen}: IncompleteListProps) => {
    const items = characters
        .filter(isDraft)
        .sort((a, b) => progressRatio(a.progress) - progressRatio(b.progress))
        .slice(0, MAX_ITEMS);

    if (items.length === 0) {
        return <EmptyState icon={<CircleCheckIcon size={20} aria-hidden="true" />} title="Tutte le schede sono complete" />;
    }

    return (
        <GlassTile className="p-2 sm:p-3">
            <ul className="divide-y divide-(--text)/8">
                {items.map((character) => {
                    const game = getGame(character.gameSystem);
                    const accent = game?.accent ?? FALLBACK_ACCENT;

                    return (
                        <li key={character.id} className="grid gap-3 px-2 py-3 sm:px-3">
                            <div className="flex items-center gap-3">
                                <CharacterAvatar name={character.name} accent={accent} size="sm" />

                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold">{character.name}</p>
                                    <p className="truncate text-xs text-(--text)/60">{`${game?.shortLabel ?? character.gameSystem} · ${character.subtitle}`}</p>
                                </div>

                                <button
                                    type="button"
                                    aria-label={`Continua ${character.name}`}
                                    onClick={() => onOpen(character)}
                                    className="dcs-btn dcs-btn-ghost dcs-btn-icon shrink-0"
                                >
                                    <ArrowRightIcon size={16} aria-hidden="true" />
                                </button>
                            </div>

                            <CreationProgressBar progress={character.progress} accent={accent} showLabel />
                        </li>
                    );
                })}
            </ul>
        </GlassTile>
    );
};
export default IncompleteList;
