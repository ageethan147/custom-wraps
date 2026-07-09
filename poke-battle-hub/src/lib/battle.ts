import { v4 as uuidv4 } from "uuid";
import type {
  BattleCard,
  BattleLogEntry,
  BattlePlayer,
  BattleState,
  QueuedPlayer,
  UserCard,
} from "@/types";

export function userCardToBattleCard(card: UserCard): BattleCard {
  return {
    instanceId: uuidv4(),
    cardId: card.id,
    name: card.name,
    hp: card.hp,
    maxHp: card.maxHp,
    imageData: card.imageData,
    attacks: card.attacks,
    energyAttached: 0,
  };
}

export function buildBattleDeck(cards: UserCard[]): BattleCard[] {
  return cards.map(userCardToBattleCard);
}

export function createBattlePlayer(
  id: string,
  name: string,
  language: QueuedPlayer["language"],
  deck: BattleCard[],
): BattlePlayer {
  const shuffled = [...deck].sort(() => Math.random() - 0.5);
  const activePokemon = shuffled[0] ?? null;
  const bench = shuffled.slice(1, 3);
  const hand = shuffled.slice(3);

  return {
    id,
    name,
    language,
    deck: shuffled,
    hand,
    activePokemon,
    bench,
    prizeCards: 3,
    isReady: true,
  };
}

export function initBattleState(
  roomId: string,
  player1: BattlePlayer,
  player2: BattlePlayer,
): BattleState {
  const players: Record<string, BattlePlayer> = {
    [player1.id]: player1,
    [player2.id]: player2,
  };

  const firstPlayer = Math.random() < 0.5 ? player1.id : player2.id;

  return {
    roomId,
    phase: "active",
    currentTurn: firstPlayer,
    players,
    log: [
      {
        id: uuidv4(),
        message: `Battle started! ${players[firstPlayer].name} goes first.`,
        timestamp: Date.now(),
        type: "system",
      },
    ],
    winner: null,
    startedAt: Date.now(),
  };
}

export function addLog(
  state: BattleState,
  message: string,
  type: BattleLogEntry["type"] = "info",
): BattleState {
  return {
    ...state,
    log: [
      ...state.log,
      { id: uuidv4(), message, timestamp: Date.now(), type },
    ],
  };
}

export function getOpponentId(state: BattleState, playerId: string): string | null {
  const ids = Object.keys(state.players);
  return ids.find((id) => id !== playerId) ?? null;
}

export function executeAttack(
  state: BattleState,
  attackerId: string,
  attackIndex: number,
): BattleState {
  if (state.phase !== "active" || state.currentTurn !== attackerId) return state;

  const attacker = state.players[attackerId];
  const opponentId = getOpponentId(state, attackerId);
  if (!opponentId || !attacker.activePokemon) return state;

  const opponent = { ...state.players[opponentId] };
  const attack = attacker.activePokemon.attacks[attackIndex];
  if (!attack) return state;

  let newState = addLog(
    state,
    `${attacker.name}'s ${attacker.activePokemon.name} used ${attack.name}! (${attack.damage} damage)`,
    "attack",
  );

  if (opponent.activePokemon) {
    const newHp = Math.max(0, opponent.activePokemon.hp - attack.damage);
    opponent.activePokemon = { ...opponent.activePokemon, hp: newHp };

    if (newHp === 0) {
      newState = addLog(
        newState,
        `${opponent.activePokemon.name} was knocked out!`,
        "system",
      );
      opponent.prizeCards = Math.max(0, opponent.prizeCards - 1);

      if (opponent.bench.length > 0) {
        const [next, ...rest] = opponent.bench;
        opponent.activePokemon = next;
        opponent.bench = rest;
        newState = addLog(
          newState,
          `${opponent.name} sent out ${next.name}!`,
          "info",
        );
      } else {
        opponent.activePokemon = null;
        newState = {
          ...newState,
          phase: "ended",
          winner: attackerId,
          players: {
            ...newState.players,
            [attackerId]: attacker,
            [opponentId]: opponent,
          },
        };
        return addLog(newState, `${attacker.name} wins the battle!`, "system");
      }
    }
  }

  const updatedAttacker = { ...attacker };
  newState = {
    ...newState,
    currentTurn: opponentId,
    players: {
      ...newState.players,
      [attackerId]: updatedAttacker,
      [opponentId]: opponent,
    },
  };

  if (opponent.prizeCards === 0) {
    newState = {
      ...newState,
      phase: "ended",
      winner: attackerId,
    };
    return addLog(newState, `${attacker.name} takes all prize cards and wins!`, "system");
  }

  return newState;
}

export function endTurn(state: BattleState, playerId: string): BattleState {
  if (state.currentTurn !== playerId) return state;
  const opponentId = getOpponentId(state, playerId);
  if (!opponentId) return state;
  return {
    ...state,
    currentTurn: opponentId,
    log: [
      ...state.log,
      {
        id: uuidv4(),
        message: `${state.players[playerId].name} ended their turn.`,
        timestamp: Date.now(),
        type: "info",
      },
    ],
  };
}

export const matchmakingQueues: Map<string, QueuedPlayer[]> = new Map();
export const activeBattles: Map<string, BattleState> = new Map();
export const socketToRoom: Map<string, string> = new Map();
export const socketToTrainer: Map<string, string> = new Map();

export function getQueue(language: string): QueuedPlayer[] {
  if (!matchmakingQueues.has(language)) {
    matchmakingQueues.set(language, []);
  }
  return matchmakingQueues.get(language)!;
}

export function getOnlineCount(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const [lang, queue] of matchmakingQueues) {
    counts[lang] = queue.length;
  }
  return counts;
}
