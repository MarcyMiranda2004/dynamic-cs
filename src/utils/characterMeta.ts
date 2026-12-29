import type {SyncState} from "@/types/characters";

interface StatusMeta {
    label: string;
    color: string;
}

// Label and color for each sync state
export const SYNC_META: Record<SyncState, StatusMeta> = {
    synced: {label: "Sincronizzata", color: "#b6f26b"},
    pending: {label: "Da sincronizzare", color: "#8b93a1"},
};

export const DRAFT_COLOR = "#9aa1ad";
