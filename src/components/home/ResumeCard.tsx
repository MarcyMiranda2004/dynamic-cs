import {CopyIcon} from "lucide-react";
import GlassTile from "@/components/common/glass/GlassTile";
import CreationProgressBar from "@/components/characters/CreationProgressBar";
import SyncStatus from "@/components/characters/SyncStatus";
import type {CharacterSummary} from "@/types/characters";
import {getGame} from "@/types/games";

const FALLBACK_ACCENT = "#9aa1ad";

interface ResumeCardProps {
    character: CharacterSummary;
    onOpen: (character: CharacterSummary) => void;
}

const ResumeCard = ({character, onOpen}: ResumeCardProps) => {
    const game = getGame(character.gameSystem);
    const accent = game?.accent ?? FALLBACK_ACCENT;

    return (
        <GlassTile as="article" accent={accent} className="flex h-full flex-col gap-6 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className="dcs-eyebrow">Riprendi da dove hai lasciato</p>
                <SyncStatus state={character.syncState} />
            </div>

            <div className="grid gap-4">
                <h2 className="dcs-display text-3xl sm:text-4xl">{character.name}</h2>

                <div className="flex flex-wrap items-center gap-2">
                    <span className="dcs-pill">{game?.shortLabel ?? character.gameSystem}</span>
                    <span className="dcs-pill">{character.subtitle}</span>
                </div>
            </div>

            <div className="mt-auto grid gap-5">
                <CreationProgressBar progress={character.progress} accent={accent} />

                <div className="flex flex-wrap items-center justify-end gap-3">
                    <button type="button" className="dcs-btn dcs-btn-ghost max-sm:flex-1">
                        <CopyIcon size={16} aria-hidden="true" />
                        Duplica
                    </button>

                    <button type="button" onClick={() => onOpen(character)} className="dcs-btn dcs-btn-primary max-sm:flex-1">
                        Apri scheda
                    </button>
                </div>
            </div>
        </GlassTile>
    );
};
export default ResumeCard;
