"use client";

import { useApp } from "@/contexts/AppContext";
import { useSocket } from "@/contexts/SocketContext";
import type { BattleCard, BattleState } from "@/types";

interface BattleViewProps {
  battleState: BattleState;
  onExit: () => void;
}

function PokemonCard({
  card,
  isActive,
  small,
}: {
  card: BattleCard | null;
  isActive?: boolean;
  small?: boolean;
}) {
  if (!card) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/5 ${
          small ? "h-24 w-16" : "h-40 w-28"
        }`}
      >
        <span className="text-slate-600">—</span>
      </div>
    );
  }

  const hpPercent = (card.hp / card.maxHp) * 100;

  return (
    <div
      className={`overflow-hidden rounded-xl border bg-slate-800/80 ${
        isActive ? "border-yellow-400 ring-2 ring-yellow-400/40" : "border-white/10"
      } ${small ? "w-20" : "w-32"}`}
    >
      {card.imageData ? (
        <img
          src={card.imageData}
          alt={card.name}
          className={`w-full object-cover ${small ? "h-24" : "h-36"}`}
        />
      ) : (
        <div
          className={`flex items-center justify-center bg-slate-700 ${
            small ? "h-24 text-2xl" : "h-36 text-4xl"
          }`}
        >
          🃏
        </div>
      )}
      <div className="p-1.5">
        <div className={`font-medium truncate ${small ? "text-xs" : "text-sm"}`}>
          {card.name}
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-700">
          <div
            className={`h-full rounded-full transition-all ${
              hpPercent > 50 ? "bg-green-400" : hpPercent > 25 ? "bg-yellow-400" : "bg-red-400"
            }`}
            style={{ width: `${hpPercent}%` }}
          />
        </div>
        <div className={`text-slate-400 ${small ? "text-[10px]" : "text-xs"}`}>
          {card.hp}/{card.maxHp} HP
        </div>
      </div>
    </div>
  );
}

export function BattleView({ battleState, onExit }: BattleViewProps) {
  const { translate } = useApp();
  const { yourPlayerId, sendBattleAction } = useSocket();

  const you = yourPlayerId ? battleState.players[yourPlayerId] : null;
  const opponentId = Object.keys(battleState.players).find(
    (id) => id !== yourPlayerId,
  );
  const opponent = opponentId ? battleState.players[opponentId] : null;

  const isYourTurn = battleState.currentTurn === yourPlayerId;
  const isEnded = battleState.phase === "ended";
  const youWon = battleState.winner === yourPlayerId;

  const handleAttack = (index: number) => {
    if (!isYourTurn || isEnded) return;
    sendBattleAction("attack", index);
  };

  const handleEndTurn = () => {
    if (!isYourTurn || isEnded) return;
    sendBattleAction("end-turn");
  };

  return (
    <div className="mx-auto max-w-5xl p-4">
      {/* Turn indicator */}
      <div className="mb-4 text-center">
        {isEnded ? (
          <div className="text-2xl font-bold text-yellow-400">
            {youWon ? translate("youWin") : translate("youLose")}
          </div>
        ) : (
          <div
            className={`inline-block rounded-full px-6 py-2 text-sm font-semibold ${
              isYourTurn
                ? "bg-green-500/20 text-green-300"
                : "bg-red-500/20 text-red-300"
            }`}
          >
            {isYourTurn ? translate("yourTurn") : translate("opponentTurn")}
          </div>
        )}
      </div>

      {/* Opponent area */}
      <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-900/10 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-semibold text-red-300">
            {opponent?.name ?? "Opponent"}
          </span>
          <span className="text-sm text-slate-400">
            {translate("prizeCards")}: {opponent?.prizeCards ?? 0}
          </span>
        </div>
        <div className="flex items-end gap-4">
          <div>
            <div className="mb-1 text-xs text-slate-500">
              {translate("bench")}
            </div>
            <div className="flex gap-2">
              {opponent?.bench.map((card) => (
                <PokemonCard key={card.instanceId} card={card} small />
              ))}
            </div>
          </div>
          <div className="ml-auto">
            <div className="mb-1 text-xs text-slate-500">
              {translate("activePokemon")}
            </div>
            <PokemonCard card={opponent?.activePokemon ?? null} isActive />
          </div>
        </div>
      </div>

      {/* Battle log */}
      <div className="mb-6 max-h-32 overflow-y-auto rounded-xl border border-white/10 bg-slate-900/60 p-3 scrollbar-thin">
        <div className="mb-1 text-xs font-medium text-slate-500">
          {translate("battleLog")}
        </div>
        {battleState.log.slice(-8).map((entry) => (
          <div
            key={entry.id}
            className={`text-sm ${
              entry.type === "attack"
                ? "text-yellow-300"
                : entry.type === "system"
                  ? "text-blue-300"
                  : "text-slate-400"
            }`}
          >
            {entry.message}
          </div>
        ))}
      </div>

      {/* Your area */}
      <div className="mb-6 rounded-2xl border border-blue-500/20 bg-blue-900/10 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-semibold text-blue-300">
            {you?.name ?? "You"}
          </span>
          <span className="text-sm text-slate-400">
            {translate("prizeCards")}: {you?.prizeCards ?? 0}
          </span>
        </div>
        <div className="flex items-end gap-4">
          <div>
            <div className="mb-1 text-xs text-slate-500">
              {translate("activePokemon")}
            </div>
            <PokemonCard card={you?.activePokemon ?? null} isActive />
          </div>
          <div>
            <div className="mb-1 text-xs text-slate-500">
              {translate("bench")}
            </div>
            <div className="flex gap-2">
              {you?.bench.map((card) => (
                <PokemonCard key={card.instanceId} card={card} small />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      {!isEnded && isYourTurn && you?.activePokemon && (
        <div className="flex flex-wrap gap-2 justify-center">
          {you.activePokemon.attacks.map((atk, i) => (
            <button
              key={i}
              onClick={() => handleAttack(i)}
              className="rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-5 py-2.5 font-semibold text-white transition-all hover:from-red-400"
            >
              {atk.name} ({atk.damage})
            </button>
          ))}
          <button
            onClick={handleEndTurn}
            className="rounded-xl border border-white/20 px-5 py-2.5 text-slate-300 hover:bg-white/5"
          >
            {translate("pass")}
          </button>
        </div>
      )}

      {isEnded && (
        <div className="text-center">
          <button
            onClick={onExit}
            className="rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 px-8 py-3 font-semibold text-slate-900"
          >
            {translate("backToLobby")}
          </button>
        </div>
      )}
    </div>
  );
}
