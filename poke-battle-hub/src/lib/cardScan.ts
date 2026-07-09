import type { CardLanguage, UserCard } from "@/types";
import { TCG_RULES } from "@/types";

const ENERGY_TYPES = [
  "Fire",
  "Water",
  "Grass",
  "Lightning",
  "Psychic",
  "Fighting",
  "Darkness",
  "Metal",
  "Colorless",
] as const;

function pickEnergyType(index: number): string {
  return ENERGY_TYPES[index % ENERGY_TYPES.length];
}

export function createCardFromLiveCapture(
  imageData: string,
  language: CardLanguage,
  cardIndex: number,
): Omit<UserCard, "id" | "addedAt"> {
  const energyType = pickEnergyType(cardIndex);
  const hp = 60 + (cardIndex % 3) * 20;

  return {
    name: `#${cardIndex + 1}`,
    language,
    type: "pokemon",
    hp,
    maxHp: hp,
    imageData,
    attacks: [
      { name: "Quick Attack", damage: 20, energyCost: 1 },
      { name: "Heavy Blow", damage: 50, energyCost: 2 },
    ],
    energyType,
    rarity: "Live",
    setName: "Live Scan",
  };
}

export function createBasicEnergyCard(
  energyType: string,
  index: number,
): Omit<UserCard, "id" | "addedAt"> {
  return {
    name: `Basic ${energyType} Energy`,
    language: "en",
    type: "energy",
    hp: 0,
    maxHp: 0,
    imageData: "",
    attacks: [],
    energyType,
    rarity: "Basic",
    setName: "Energy",
  };
}

export function generateEnergyCardsForDeck(
  pokemonCards: UserCard[],
  count: number,
): Omit<UserCard, "id" | "addedAt">[] {
  const energies: Omit<UserCard, "id" | "addedAt">[] = [];
  for (let i = 0; i < count; i++) {
    const type =
      pokemonCards[i % pokemonCards.length]?.energyType ??
      pickEnergyType(i);
    energies.push(createBasicEnergyCard(type, i));
  }
  return energies;
}
