import type {SyncState} from "@/types/characters";
import {SYNC_META} from "@/utils/characterMeta";

interface SyncStatusProps {
    state: SyncState;
    className?: string;
}

const SyncStatus = ({state, className = ""}: SyncStatusProps) => (
    <span className={`inline-flex items-center gap-1.5 text-xs text-(--text)/70 ${className}`}>
        <span aria-hidden="true" className="size-1.5 rounded-full" style={{background: SYNC_META[state].color}} />
        {SYNC_META[state].label}
    </span>
);
export default SyncStatus;
