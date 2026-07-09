export type CardLanguage = "zh-TW" | "zh-CN" | "ja" | "en" | "ko";

export interface CardLanguageInfo {
  code: CardLanguage;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const CARD_LANGUAGES: CardLanguageInfo[] = [
  { code: "zh-TW", label: "Traditional Chinese", nativeLabel: "繁體中文", flag: "🇹🇼" },
  { code: "zh-CN", label: "Simplified Chinese", nativeLabel: "简体中文", flag: "🇨🇳" },
  { code: "ja", label: "Japanese", nativeLabel: "日本語", flag: "🇯🇵" },
  { code: "en", label: "English", nativeLabel: "English", flag: "🇺🇸" },
  { code: "ko", label: "Korean", nativeLabel: "한국어", flag: "🇰🇷" },
];

export type CardType = "pokemon" | "trainer" | "energy";

export interface Attack {
  name: string;
  damage: number;
  energyCost: number;
}

export interface UserCard {
  id: string;
  name: string;
  language: CardLanguage;
  type: CardType;
  hp: number;
  maxHp: number;
  imageData: string;
  attacks: Attack[];
  energyType: string;
  rarity: string;
  setName: string;
  addedAt: number;
}

export interface TrainerProfile {
  id: string;
  name: string;
  language: CardLanguage;
  avatar?: string;
}

export interface Deck {
  id: string;
  name: string;
  language: CardLanguage;
  cardIds: string[];
}

export type BattlePhase =
  | "waiting"
  | "coin-flip"
  | "active"
  | "ended";

export interface BattleCard {
  instanceId: string;
  cardId: string;
  name: string;
  hp: number;
  maxHp: number;
  imageData: string;
  attacks: Attack[];
  energyAttached: number;
}

export interface BattlePlayer {
  id: string;
  name: string;
  language: CardLanguage;
  deck: BattleCard[];
  hand: BattleCard[];
  activePokemon: BattleCard | null;
  bench: BattleCard[];
  prizeCards: number;
  isReady: boolean;
}

export interface BattleState {
  roomId: string;
  phase: BattlePhase;
  currentTurn: string | null;
  players: Record<string, BattlePlayer>;
  log: BattleLogEntry[];
  winner: string | null;
  startedAt: number;
}

export interface BattleLogEntry {
  id: string;
  message: string;
  timestamp: number;
  type: "info" | "attack" | "system";
}

export interface QueuedPlayer {
  socketId: string;
  trainerId: string;
  trainerName: string;
  language: CardLanguage;
  deck: BattleCard[];
  joinedAt: number;
}

export type AppView = "home" | "collection" | "deck" | "lobby" | "battle";
