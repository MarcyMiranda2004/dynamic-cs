import {PlusIcon} from "lucide-react";
import GlassTile from "@/components/common/glass/GlassTile";

interface NewCharacterTileProps {
    onClick: () => void;
    className?: string;
}

const NewCharacterTile = ({onClick, className = ""}: NewCharacterTileProps) => (
    <GlassTile
        as="button"
        interactive
        onClick={onClick}
        className={`group flex min-h-44 flex-col items-center justify-center gap-4 border-dashed p-5 sm:flex-row sm:gap-5 ${className}`}
    >
        <span className="grid size-12 place-items-center rounded-full border border-(--fake-glass-border) bg-(--text)/8 text-(--text)/70 transition-colors group-hover:bg-(--text)/14 group-hover:text-(--text)">
            <PlusIcon size={22} aria-hidden="true" />
        </span>

        <span className="grid gap-1 text-center sm:text-left">
            <span className="text-base font-bold">Nuovo personaggio</span>
            <span className="text-sm text-(--text)/60">Scegli un sistema di gioco</span>
        </span>
    </GlassTile>
);
export default NewCharacterTile;
