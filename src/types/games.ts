import CyberpunkRedCardCover from "@/assets/cyberpunk/CyberpunkRedCardCover.jpg";
import CallOfChtulhu from "@/assets/call-of-chulhu/CallOfChtulhu7eCoverCard.jpg";
import SeventhSea from "@/assets/7th-sea/7thSea3eCoverCard.jpg";
import DungeonsAndDragons from "@/assets/dungeond-and-dragons/DungeonsAndDragons5eCoverCard.jpg";
import Pathfinder from "@/assets/pathfinder/Pathfinder2eCoverCard.jpg";
import VampireTheMasquerade from "@/assets/vampire-the-masquerde/VampireTheMasquerade6eCoverCard.jpg";

export interface GameProps {
    key: string;
    label: string;
    shortLabel: string;
    gameSystem: string;
    coverCard: string;
    accent: string;
};

// Supported games
export const gamesSheets: GameProps[] = [
    {key: "cyberpunk-red", label: "Cyberpunk Red", shortLabel: "Cyberpunk RED", gameSystem: "cyberpunk-red", coverCard: CyberpunkRedCardCover, accent: "#38d5ff"},
    {key: "call-of-cthulhu-7e", label: "Call of Cthulhu (7e)", shortLabel: "Call of Cthulhu", gameSystem: "call-of-cthulhu-7e", coverCard: CallOfChtulhu, accent: "#b6f26b"},
    {key: "7th-sea-3e", label: "7th Sea (3e)", shortLabel: "7th Sea", gameSystem: "7th-sea-3e", coverCard: SeventhSea, accent: "#ffbf3f"},
    {key: "vampire-the-masquerade-6e", label: "Vampire: The Masquerade (6e)", shortLabel: "Vampire", gameSystem: "vampire-the-masquerade-6e", coverCard: VampireTheMasquerade, accent: "#ff4d6d"},
    {key: "dungeons-and-dragons-5e", label: "Dungeons & Dragons (5e)", shortLabel: "D&D 5e", gameSystem: "dungeons-and-dragons-5e", coverCard: DungeonsAndDragons, accent: "#a07bff"},
    {key: "pathfinder-2e", label: "Pathfinder (2e)", shortLabel: "Pathfinder 2e", gameSystem: "pathfinder-2e", coverCard: Pathfinder, accent: "#ff8a4c"},
];

export const getGame = (gameSystem: string): GameProps | undefined =>
    gamesSheets.find((game) => game.gameSystem === gameSystem);
