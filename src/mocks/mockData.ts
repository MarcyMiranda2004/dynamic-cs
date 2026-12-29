import type {CharacterSummary} from "@/types/characters";
import type {UserDoc} from "@/types/global-types";

// Fake data until characters are saved for real
const DAY_MS = 24 * 60 * 60 * 1000;

const daysAgo = (days: number) => new Date(Date.now() - days * DAY_MS).toISOString();

const progress = (done: number, nextStep: string | null = null, total = 5) => ({done, total, nextStep});

export const MOCK_USER_DOC: Pick<UserDoc, "favoriteSystems"> = {
    favoriteSystems: ["cyberpunk-red", "call-of-cthulhu-7e", "dungeons-and-dragons-5e"],
};

export const MOCK_CHARACTERS: CharacterSummary[] = [
    {id: "c1", name: "Nova Reyes", gameSystem: "cyberpunk-red", subtitle: "Solo", progress: progress(4, "Equipaggiamento"), syncState: "synced", isFavorite: true, lastUpdateAt: daysAgo(1)},
    {id: "c2", name: "Edith Marrow", gameSystem: "call-of-cthulhu-7e", subtitle: "Investigatrice", progress: progress(3, "Abilità"), syncState: "synced", isFavorite: false, lastUpdateAt: daysAgo(3)},
    {id: "c3", name: "Viktor Caine", gameSystem: "vampire-the-masquerade-6e", subtitle: "Brujah, 8ª generazione", progress: progress(5), syncState: "pending", isFavorite: false, lastUpdateAt: daysAgo(2)},
    {id: "c4", name: "Mirela Vance", gameSystem: "7th-sea-3e", subtitle: "Corsara", progress: progress(5), syncState: "synced", isFavorite: true, lastUpdateAt: daysAgo(5)},
    {id: "c5", name: "Aelindra", gameSystem: "dungeons-and-dragons-5e", subtitle: "Elfa, Ranger", progress: progress(5), syncState: "synced", isFavorite: false, lastUpdateAt: daysAgo(6)},
    {id: "c6", name: "Kade Okoro", gameSystem: "cyberpunk-red", subtitle: "Netrunner", progress: progress(2, "Statistiche"), syncState: "synced", isFavorite: false, lastUpdateAt: daysAgo(9)},
    {id: "c7", name: "Thorn Ashveil", gameSystem: "pathfinder-2e", subtitle: "Guerriero nano", progress: progress(5), syncState: "synced", isFavorite: false, lastUpdateAt: daysAgo(14)},
    {id: "c8", name: "Lucien Dray", gameSystem: "vampire-the-masquerade-6e", subtitle: "Ventrue, 10ª generazione", progress: progress(4, "Background"), syncState: "pending", isFavorite: true, lastUpdateAt: daysAgo(20)},
];
