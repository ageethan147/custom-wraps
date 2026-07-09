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
export type PokemonStage = "basic" | "stage1" | "stage2";
export type EnergyType =
  | "Fire"
  | "Water"
  | "Grass"
  | "Lightning"
  | "Psychic"
  | "Fighting"
  | "Darkness"
  | "Metal"
  | "Fairy"
  | "Dragon"
  | "Colorless";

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

export type BattlePhase = "setup" | "active" | "ended";
export type TurnPhase = "main" | "ended";

export interface BattleCard {
  instanceId: string;
  cardId: string;
  name: string;
  hp: number;
  maxHp: number;
  imageData: string;
  attacks: Attack[];
  energyAttached: string[];
  energyType: string;
  cardType: CardType;
  stage: PokemonStage;
  retreatCost: number;
  weakness?: string;
  resistance?: string;
}

export interface BattlePlayer {
  id: string;
  name: string;
  language: CardLanguage;
  deck: BattleCard[];
  hand: BattleCard[];
  discard: BattleCard[];
  activePokemon: BattleCard | null;
  bench: BattleCard[];
  prizeCards: BattleCard[];
  hasAttachedEnergy: boolean;
  hasAttacked: boolean;
  hasRetreated: boolean;
}

export interface BattleState {
  roomId: string;
  phase: BattlePhase;
  turnPhase: TurnPhase;
  currentTurn: string | null;
  firstPlayerId: string | null;
  isFirstTurn: boolean;
  turnNumber: number;
  pendingPromote: string | null;
  players: Record<string, BattlePlayer>;
  log: BattleLogEntry[];
  winner: string | null;
  winReason: string | null;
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

export type BattleActionType =
  | "attach-energy"
  | "play-bench"
  | "attack"
  | "retreat"
  | "promote-bench"
  | "end-turn";

export interface BattleActionPayload {
  action: BattleActionType;
  handIndex?: number;
  target?: "active" | "bench";
  benchIndex?: number;
  attackIndex?: number;
}

export type AppView = "home" | "collection" | "deck" | "lobby" | "battle";

// Official Pokémon TCG constants (simplified digital adaptation)
export const TCG_RULES = {
  PRIZE_COUNT: 6,
  OPENING_HAND: 7,
  MAX_BENCH: 5,
  BENCH_ON_SETUP: 3,
  WEAKNESS_BONUS: 20,
  RESISTANCE_REDUCTION: 20,
  MIN_SCANNED_CARDS: 6,
  DECK_SIZE: 40,
} as const;
