import type {CreationProgress} from "@/types/sheet";

export type SyncState = 'synced' | 'pending';

// Light character data for lists and cards
export interface CharacterSummary {
    id: string;
    name: string;
    gameSystem: string;
    subtitle: string;
    progress: CreationProgress;
    syncState: SyncState;
    isFavorite: boolean;
    lastUpdateAt: string;
}
