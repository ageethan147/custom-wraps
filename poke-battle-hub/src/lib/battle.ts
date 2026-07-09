import { v4 as uuidv4 } from "uuid";
import type {
  BattleActionPayload,
  BattleCard,
  BattleLogEntry,
  BattlePlayer,
  BattleState,
  QueuedPlayer,
  UserCard,
} from "@/types";
import { TCG_RULES } from "@/types";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function cloneCard(card: BattleCard): BattleCard {
  return {
    ...card,
    instanceId: uuidv4(),
    energyAttached: [...card.energyAttached],
    attacks: card.attacks.map((a) => ({ ...a })),
  };
}

export function userCardToBattleCard(card: UserCard): BattleCard {
  const retreatCost = card.type === "pokemon" ? Math.min(3, Math.max(1, Math.ceil(card.hp / 40))) : 0;
  return {
    instanceId: uuidv4(),
    cardId: card.id,
    name: card.name,
    hp: card.hp,
    maxHp: card.maxHp,
    imageData: card.imageData,
    attacks: card.attacks,
    energyAttached: [],
    energyType: card.energyType,
    cardType: card.type,
    stage: "basic",
    retreatCost,
    weakness: getWeakness(card.energyType),
    resistance: getResistance(card.energyType),
  };
}

function getWeakness(type: string): string | undefined {
  const map: Record<string, string> = {
    Fire: "Water",
    Water: "Lightning",
    Grass: "Fire",
    Lightning: "Fighting",
    Psychic: "Darkness",
    Fighting: "Psychic",
  };
  return map[type];
}

function getResistance(type: string): string | undefined {
  const map: Record<string, string> = {
    Fire: "Grass",
    Water: "Grass",
    Grass: "Water",
    Lightning: "Metal",
    Psychic: "Fighting",
  };
  return map[type];
}

function createEnergyBattleCard(energyType: string): BattleCard {
  return {
    instanceId: uuidv4(),
    cardId: `energy-${uuidv4()}`,
    name: `Basic ${energyType}`,
    hp: 0,
    maxHp: 0,
    imageData: "",
    attacks: [],
    energyAttached: [],
    energyType,
    cardType: "energy",
    stage: "basic",
    retreatCost: 0,
  };
}

export function buildBattleDeck(cards: UserCard[]): BattleCard[] {
  const pokemon = cards
    .filter((c) => c.type === "pokemon")
    .map(userCardToBattleCard);

  const expanded: BattleCard[] = [];
  while (expanded.length < TCG_RULES.DECK_SIZE - 12) {
    for (const p of pokemon) {
      expanded.push(cloneCard(p));
      if (expanded.length >= TCG_RULES.DECK_SIZE - 12) break;
    }
  }

  const energyCount = TCG_RULES.DECK_SIZE - expanded.length;
  for (let i = 0; i < energyCount; i++) {
    const type = pokemon[i % pokemon.length]?.energyType ?? "Colorless";
    expanded.push(createEnergyBattleCard(type));
  }

  return shuffle(expanded);
}

function emptyPlayerFlags(): Pick<
  BattlePlayer,
  "hasAttachedEnergy" | "hasAttacked" | "hasRetreated"
> {
  return {
    hasAttachedEnergy: false,
    hasAttacked: false,
    hasRetreated: false,
  };
}

function findBasicInHand(hand: BattleCard[]): number {
  return hand.findIndex((c) => c.cardType === "pokemon" && c.stage === "basic");
}

function setupPlayerHand(
  id: string,
  name: string,
  language: QueuedPlayer["language"],
  deck: BattleCard[],
): BattlePlayer {
  let drawPile = shuffle(deck.map(cloneCard));
  let mulligans = 0;

  while (mulligans < 5) {
    const prizeCards = drawPile.splice(0, TCG_RULES.PRIZE_COUNT);
    const hand = drawPile.splice(0, TCG_RULES.OPENING_HAND);

    if (findBasicInHand(hand) >= 0) {
      const basicIdx = findBasicInHand(hand);
      const activePokemon = hand.splice(basicIdx, 1)[0];

      const bench: BattleCard[] = [];
      for (let i = 0; i < TCG_RULES.BENCH_ON_SETUP && bench.length < TCG_RULES.MAX_BENCH; i++) {
        const idx = findBasicInHand(hand);
        if (idx < 0) break;
        bench.push(hand.splice(idx, 1)[0]);
      }

      return {
        id,
        name,
        language,
        deck: drawPile,
        hand,
        discard: [],
        activePokemon,
        bench,
        prizeCards,
        ...emptyPlayerFlags(),
      };
    }

    drawPile = shuffle([...drawPile, ...prizeCards, ...hand]);
    mulligans++;
  }

  const prizeCards = drawPile.splice(0, TCG_RULES.PRIZE_COUNT);
  const hand = drawPile.splice(0, TCG_RULES.OPENING_HAND);
  const activePokemon = hand.find((c) => c.cardType === "pokemon") ?? hand[0] ?? null;
  const filteredHand = activePokemon
    ? hand.filter((c) => c.instanceId !== activePokemon.instanceId)
    : hand;

  return {
    id,
    name,
    language,
    deck: drawPile,
    hand: filteredHand,
    discard: [],
    activePokemon,
    bench: [],
    prizeCards,
    ...emptyPlayerFlags(),
  };
}

export function createBattlePlayer(
  id: string,
  name: string,
  language: QueuedPlayer["language"],
  deck: BattleCard[],
): BattlePlayer {
  return setupPlayerHand(id, name, language, deck);
}

export function initBattleState(
  roomId: string,
  player1: BattlePlayer,
  player2: BattlePlayer,
): BattleState {
  const firstPlayer = Math.random() < 0.5 ? player1.id : player2.id;

  return {
    roomId,
    phase: "active",
    turnPhase: "main",
    currentTurn: firstPlayer,
    firstPlayerId: firstPlayer,
    isFirstTurn: true,
    turnNumber: 1,
    pendingPromote: null,
    players: {
      [player1.id]: player1,
      [player2.id]: player2,
    },
    log: [
      {
        id: uuidv4(),
        message: `Game start! ${firstPlayer === player1.id ? player1.name : player2.name} goes first. (${TCG_RULES.PRIZE_COUNT} Prize cards each)`,
        timestamp: Date.now(),
        type: "system",
      },
      {
        id: uuidv4(),
        message: `Each player drew ${TCG_RULES.OPENING_HAND} cards and placed Active + Bench Pokémon.`,
        timestamp: Date.now(),
        type: "info",
      },
    ],
    winner: null,
    winReason: null,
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

export function getOpponentId(
  state: BattleState,
  playerId: string,
): string | null {
  return Object.keys(state.players).find((id) => id !== playerId) ?? null;
}

function updatePlayer(
  state: BattleState,
  playerId: string,
  player: BattlePlayer,
): BattleState {
  return {
    ...state,
    players: { ...state.players, [playerId]: player },
  };
}

function setWinner(
  state: BattleState,
  winnerId: string,
  reason: string,
): BattleState {
  const winner = state.players[winnerId];
  return addLog(
    {
      ...state,
      phase: "ended",
      turnPhase: "ended",
      winner: winnerId,
      winReason: reason,
    },
    `${winner.name} wins! ${reason}`,
    "system",
  );
}

function checkWinConditions(state: BattleState): BattleState {
  for (const [id, player] of Object.entries(state.players)) {
    if (player.prizeCards.length === 0) {
      return setWinner(state, id, "Took all Prize cards!");
    }
    const opponentId = getOpponentId(state, id);
    if (!opponentId) continue;
    const opponent = state.players[opponentId];
    if (!opponent.activePokemon && opponent.bench.length === 0) {
      return setWinner(state, id, "All opponent Pokémon were Knocked Out!");
    }
  }
  return state;
}

function resetTurnFlags(player: BattlePlayer): BattlePlayer {
  return {
    ...player,
    hasAttachedEnergy: false,
    hasAttacked: false,
    hasRetreated: false,
  };
}

function beginTurn(state: BattleState, playerId: string): BattleState {
  const player = { ...state.players[playerId] };
  let newState = state;

  const skipDraw =
    state.isFirstTurn && state.firstPlayerId === playerId;

  if (!skipDraw) {
    if (player.deck.length === 0) {
      const opponentId = getOpponentId(state, playerId);
      if (opponentId) {
        return setWinner(
          state,
          opponentId,
          "Opponent couldn't draw a card at the start of their turn!",
        );
      }
    } else {
      const drawn = player.deck.shift()!;
      player.hand.push(drawn);
      newState = addLog(
        newState,
        `${player.name} drew a card. (${player.deck.length} left in deck)`,
        "info",
      );
    }
  }

  const updated = resetTurnFlags(player);
  return {
    ...updatePlayer(newState, playerId, updated),
    isFirstTurn: false,
    turnPhase: "main",
  };
}

function canAffordAttack(card: BattleCard, attack: BattleCard["attacks"][0]): boolean {
  return card.energyAttached.length >= attack.energyCost;
}

function calcDamage(
  attacker: BattleCard,
  attack: BattleCard["attacks"][0],
  defender: BattleCard,
): number {
  let damage = attack.damage;
  if (defender.weakness === attacker.energyType) {
    damage += TCG_RULES.WEAKNESS_BONUS;
  }
  if (defender.resistance === attacker.energyType) {
    damage = Math.max(0, damage - TCG_RULES.RESISTANCE_REDUCTION);
  }
  return damage;
}

function knockOutPokemon(
  state: BattleState,
  attackerId: string,
  defenderId: string,
  knockedOutName: string,
): BattleState {
  let newState = addLog(
    state,
    `${knockedOutName} was Knocked Out!`,
    "system",
  );

  const attacker = { ...newState.players[attackerId] };
  if (attacker.prizeCards.length > 0) {
    attacker.prizeCards = attacker.prizeCards.slice(1);
    newState = updatePlayer(newState, attackerId, attacker);
    newState = addLog(
      newState,
      `${attacker.name} took a Prize card! (${attacker.prizeCards.length} remaining)`,
      "system",
    );
  }

  const defender = { ...newState.players[defenderId] };
  defender.activePokemon = null;

  if (defender.bench.length > 0) {
    newState = updatePlayer(newState, defenderId, defender);
    return {
      ...newState,
      pendingPromote: defenderId,
    };
  }

  newState = updatePlayer(newState, defenderId, defender);
  return checkWinConditions(newState);
}

function endTurnSwitch(state: BattleState, playerId: string): BattleState {
  const opponentId = getOpponentId(state, playerId);
  if (!opponentId) return state;

  let newState = addLog(
    state,
    `${state.players[playerId].name} ended their turn.`,
    "info",
  );

  newState = {
    ...newState,
    currentTurn: opponentId,
    turnNumber: newState.turnNumber + 1,
    pendingPromote: null,
  };

  return beginTurn(newState, opponentId);
}

export function attachEnergy(
  state: BattleState,
  playerId: string,
  handIndex: number,
  target: "active" | "bench",
  benchIndex?: number,
): BattleState {
  if (state.phase !== "active" || state.currentTurn !== playerId) return state;
  if (state.pendingPromote) return state;

  const player = { ...state.players[playerId] };
  if (player.hasAttachedEnergy) return state;

  const energyCard = player.hand[handIndex];
  if (!energyCard || energyCard.cardType !== "energy") return state;

  let targetPokemon: BattleCard | null = null;
  if (target === "active") {
    targetPokemon = player.activePokemon;
  } else if (benchIndex !== undefined && player.bench[benchIndex]) {
    targetPokemon = player.bench[benchIndex];
  }
  if (!targetPokemon) return state;

  const updatedTarget = {
    ...targetPokemon,
    energyAttached: [...targetPokemon.energyAttached, energyCard.energyType],
  };

  player.hand.splice(handIndex, 1);
  player.discard.push(energyCard);
  player.hasAttachedEnergy = true;

  if (target === "active") {
    player.activePokemon = updatedTarget;
  } else if (benchIndex !== undefined) {
    player.bench = player.bench.map((c, i) =>
      i === benchIndex ? updatedTarget : c,
    );
  }

  let newState = updatePlayer(state, playerId, player);
  return addLog(
    newState,
    `${player.name} attached ${energyCard.energyType} Energy to ${updatedTarget.name}.`,
    "info",
  );
}

export function playToBench(
  state: BattleState,
  playerId: string,
  handIndex: number,
): BattleState {
  if (state.phase !== "active" || state.currentTurn !== playerId) return state;
  if (state.pendingPromote) return state;

  const player = { ...state.players[playerId] };
  if (player.bench.length >= TCG_RULES.MAX_BENCH) return state;

  const card = player.hand[handIndex];
  if (!card || card.cardType !== "pokemon" || card.stage !== "basic") return state;

  player.hand.splice(handIndex, 1);
  player.bench.push({ ...card, energyAttached: [] });

  let newState = updatePlayer(state, playerId, player);
  return addLog(
    newState,
    `${player.name} put ${card.name} onto the Bench.`,
    "info",
  );
}

export function executeAttack(
  state: BattleState,
  attackerId: string,
  attackIndex: number,
): BattleState {
  if (state.phase !== "active" || state.currentTurn !== attackerId) return state;
  if (state.pendingPromote) return state;

  const attacker = { ...state.players[attackerId] };
  if (attacker.hasAttacked || !attacker.activePokemon) return state;

  const opponentId = getOpponentId(state, attackerId);
  if (!opponentId) return state;

  const opponent = { ...state.players[opponentId] };
  if (!opponent.activePokemon) return state;

  const attack = attacker.activePokemon.attacks[attackIndex];
  if (!attack || !canAffordAttack(attacker.activePokemon, attack)) return state;

  attacker.hasAttacked = true;

  let newState = addLog(
    state,
    `${attacker.name}'s ${attacker.activePokemon.name} used ${attack.name}!`,
    "attack",
  );

  const damage = calcDamage(
    attacker.activePokemon,
    attack,
    opponent.activePokemon,
  );

  newState = updatePlayer(newState, attackerId, attacker);

  const defender = { ...opponent.activePokemon };
  defender.hp = Math.max(0, defender.hp - damage);
  opponent.activePokemon = defender;

  newState = addLog(
    newState,
    `Dealt ${damage} damage! (${defender.hp}/${defender.maxHp} HP remaining)`,
    "attack",
  );

  newState = updatePlayer(newState, opponentId, opponent);

  if (defender.hp === 0) {
    const koName = defender.name;
    newState = knockOutPokemon(newState, attackerId, opponentId, koName);
    newState = checkWinConditions(newState);
    if (newState.phase === "ended") return newState;
    if (newState.pendingPromote) return newState;
  }

  return endTurnSwitch(newState, attackerId);
}

export function retreatActive(
  state: BattleState,
  playerId: string,
  benchIndex: number,
): BattleState {
  if (state.phase !== "active" || state.currentTurn !== playerId) return state;
  if (state.pendingPromote) return state;

  const player = { ...state.players[playerId] };
  if (player.hasRetreated || !player.activePokemon) return state;

  const benchPokemon = player.bench[benchIndex];
  if (!benchPokemon) return state;

  const cost = player.activePokemon.retreatCost;
  if (player.activePokemon.energyAttached.length < cost) return state;

  const active = { ...player.activePokemon };
  active.energyAttached = active.energyAttached.slice(cost);
  active.energyAttached.forEach((e) => {
    player.discard.push(createEnergyBattleCard(e));
  });

  player.bench = player.bench.filter((_, i) => i !== benchIndex);
  player.bench.push(active);
  player.activePokemon = { ...benchPokemon };
  player.hasRetreated = true;

  let newState = updatePlayer(state, playerId, player);
  return addLog(
    newState,
    `${player.name} retreated and sent out ${benchPokemon.name}!`,
    "info",
  );
}

export function promoteFromBench(
  state: BattleState,
  playerId: string,
  benchIndex: number,
): BattleState {
  if (state.pendingPromote !== playerId) return state;

  const player = { ...state.players[playerId] };
  const benchPokemon = player.bench[benchIndex];
  if (!benchPokemon) return state;

  player.activePokemon = benchPokemon;
  player.bench = player.bench.filter((_, i) => i !== benchIndex);

  let newState = {
    ...updatePlayer(state, playerId, player),
    pendingPromote: null,
  };

  return addLog(
    newState,
    `${player.name} sent out ${benchPokemon.name}!`,
    "info",
  );
}

export function endTurn(state: BattleState, playerId: string): BattleState {
  if (state.currentTurn !== playerId || state.pendingPromote) return state;
  return endTurnSwitch(state, playerId);
}

export function processBattleAction(
  state: BattleState,
  playerId: string,
  payload: BattleActionPayload,
): BattleState {
  switch (payload.action) {
    case "attach-energy":
      if (payload.handIndex === undefined || !payload.target) return state;
      return attachEnergy(
        state,
        playerId,
        payload.handIndex,
        payload.target,
        payload.benchIndex,
      );
    case "play-bench":
      if (payload.handIndex === undefined) return state;
      return playToBench(state, playerId, payload.handIndex);
    case "attack":
      if (payload.attackIndex === undefined) return state;
      return executeAttack(state, playerId, payload.attackIndex);
    case "retreat":
      if (payload.benchIndex === undefined) return state;
      return retreatActive(state, playerId, payload.benchIndex);
    case "promote-bench":
      if (payload.benchIndex === undefined) return state;
      return promoteFromBench(state, playerId, payload.benchIndex);
    case "end-turn":
      return endTurn(state, playerId);
    default:
      return state;
  }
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
