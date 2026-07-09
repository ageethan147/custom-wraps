import type { CardLanguage, UserCard } from "@/types";

export function createCardFromLiveCapture(
  imageData: string,
  language: CardLanguage,
  cardIndex: number,
): Omit<UserCard, "id" | "addedAt"> {
  return {
    name: `#${cardIndex + 1}`,
    language,
    type: "pokemon",
    hp: 60,
    maxHp: 60,
    imageData,
    attacks: [
      { name: "Strike", damage: 30, energyCost: 1 },
      { name: "Power Blast", damage: 50, energyCost: 2 },
    ],
    energyType: "Colorless",
    rarity: "Live",
    setName: "Live Scan",
  };
}
