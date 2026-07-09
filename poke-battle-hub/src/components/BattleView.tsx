"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { useSocket } from "@/contexts/SocketContext";
import { useLiveCamera } from "@/hooks/useLiveCamera";
import { useWebRTC } from "@/hooks/useWebRTC";
import { LiveCamera } from "@/components/LiveCamera";
import type { BattleCard, BattleState } from "@/types";
import { TCG_RULES } from "@/types";

interface BattleViewProps {
  battleState: BattleState;
  onExit: () => void;
}

function RemoteVideo({ stream }: { stream: MediaStream | null }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(() => {});
    }
  }, [stream]);

  return (
    <div className="relative h-28 w-full overflow-hidden bg-black sm:h-36">
      {stream ? (
        <video ref={videoRef} autoPlay playsInline className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-slate-500">
          ...
        </div>
      )}
    </div>
  );
}

function FieldCard({
  card,
  small,
  label,
}: {
  card: BattleCard | null;
  small?: boolean;
  label?: string;
}) {
  if (!card) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border border-dashed border-white/20 bg-white/5 ${
          small ? "h-16 w-12" : "h-20 w-14"
        }`}
      >
        <span className="text-slate-600 text-xs">—</span>
      </div>
    );
  }

  const hpPct = (card.hp / card.maxHp) * 100;

  return (
    <div className={`relative ${small ? "w-12" : "w-14"}`}>
      {label && (
        <div className="mb-0.5 truncate text-[9px] text-slate-500">{label}</div>
      )}
      <div className="overflow-hidden rounded-lg border border-white/20 bg-slate-800">
        {card.imageData ? (
          <img
            src={card.imageData}
            alt={card.name}
            className={`w-full object-cover ${small ? "h-16" : "h-20"}`}
          />
        ) : (
          <div
            className={`flex items-center justify-center bg-slate-700 ${small ? "h-16 text-lg" : "h-20 text-xl"}`}
          >
            {card.cardType === "energy" ? "⚡" : "🃏"}
          </div>
        )}
        {card.cardType === "pokemon" && (
          <div className="p-0.5">
            <div className="h-1 overflow-hidden rounded-full bg-slate-700">
              <div
                className={`h-full ${hpPct > 50 ? "bg-green-400" : hpPct > 25 ? "bg-yellow-400" : "bg-red-400"}`}
                style={{ width: `${hpPct}%` }}
              />
            </div>
            <div className="text-[8px] text-slate-400">
              {card.hp}/{card.maxHp}
            </div>
            {card.energyAttached.length > 0 && (
              <div className="text-[8px] text-yellow-400">
                ⚡×{card.energyAttached.length}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PrizeRow({ count, total }: { count: number; total: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-8 w-6 rounded border ${
            i < count
              ? "border-yellow-400/50 bg-yellow-400/20"
              : "border-green-400/50 bg-green-400/30"
          }`}
        />
      ))}
    </div>
  );
}

export function BattleView({ battleState, onExit }: BattleViewProps) {
  const { translate } = useApp();
  const { socket, roomId, yourPlayerId, sendBattleAction } = useSocket();
  const { videoRef, stream, active, start } = useLiveCamera({
    facingMode: "environment",
  });
  const [attachMode, setAttachMode] = useState(false);

  const opponentId =
    Object.keys(battleState.players).find((id) => id !== yourPlayerId) ?? null;

  const { remoteStream, connected: videoConnected } = useWebRTC({
    socket,
    roomId,
    playerId: yourPlayerId,
    opponentId,
    localStream: stream,
    enabled: !!roomId && !!yourPlayerId && !!stream,
  });

  useEffect(() => {
    start();
  }, [start]);

  const you = yourPlayerId ? battleState.players[yourPlayerId] : null;
  const opponent = opponentId ? battleState.players[opponentId] : null;

  const isYourTurn = battleState.currentTurn === yourPlayerId;
  const isEnded = battleState.phase === "ended";
  const youWon = battleState.winner === yourPlayerId;
  const mustPromote =
    battleState.pendingPromote === yourPlayerId && !isEnded;

  const energyInHand =
    you?.hand
      .map((c, i) => ({ card: c, index: i }))
      .filter(({ card }) => card.cardType === "energy") ?? [];

  const basicInHand =
    you?.hand
      .map((c, i) => ({ card: c, index: i }))
      .filter(({ card }) => card.cardType === "pokemon" && card.stage === "basic") ?? [];

  const canAttach =
    isYourTurn && !mustPromote && you && !you.hasAttachedEnergy && energyInHand.length > 0;

  const handleAttach = (handIndex: number, target: "active" | "bench", benchIndex?: number) => {
    sendBattleAction({ action: "attach-energy", handIndex, target, benchIndex });
    setAttachMode(false);
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col bg-black">
      {/* Status bar */}
      <div className="z-10 bg-slate-900/95 px-3 py-2 text-center backdrop-blur-sm">
        {isEnded ? (
          <span className="text-base font-bold text-yellow-400">
            {youWon ? translate("youWin") : translate("youLose")}
            {battleState.winReason && (
              <span className="block text-xs font-normal text-slate-400">
                {battleState.winReason}
              </span>
            )}
          </span>
        ) : mustPromote ? (
          <span className="text-sm font-semibold text-orange-400">
            {translate("selectBenchPokemon")}
          </span>
        ) : (
          <span
            className={`text-xs font-semibold sm:text-sm ${
              isYourTurn ? "text-green-400" : "text-red-400"
            }`}
          >
            {isYourTurn ? translate("yourTurn") : translate("opponentTurn")}
            {" · "}
            {translate("turn")} {battleState.turnNumber}
          </span>
        )}
      </div>

      {/* Opponent live + field */}
      <div className="border-b border-white/10 bg-slate-900/80">
        <div className="flex items-center justify-between px-3 py-1">
          <span className="text-xs font-medium text-red-300">
            {translate("opponentLive")} · {opponent?.name}
            {videoConnected && " ✓"}
          </span>
          <div className="flex items-center gap-2 text-[10px] text-slate-500">
            <span>{translate("deck")}: {opponent?.deck.length}</span>
            <span>{translate("hand")}: {opponent?.hand.length}</span>
          </div>
        </div>
        <RemoteVideo stream={remoteStream} />

        <div className="flex items-end justify-between gap-2 px-3 py-2">
          <div>
            <div className="mb-1 text-[10px] text-slate-500">{translate("prizeCards")}</div>
            <PrizeRow
              count={opponent?.prizeCards.length ?? 0}
              total={TCG_RULES.PRIZE_COUNT}
            />
          </div>
          <div className="flex items-end gap-2">
            <div>
              <div className="mb-1 text-[10px] text-slate-500">{translate("bench")}</div>
              <div className="flex gap-1">
                {opponent?.bench.map((c) => (
                  <FieldCard key={c.instanceId} card={c} small />
                ))}
              </div>
            </div>
            <FieldCard card={opponent?.activePokemon ?? null} label={translate("activePokemon")} />
          </div>
        </div>
      </div>

      {/* Battle log */}
      <div className="max-h-14 overflow-y-auto bg-slate-950 px-3 py-1.5 scrollbar-thin">
        {battleState.log.slice(-4).map((entry) => (
          <div
            key={entry.id}
            className={`text-[10px] leading-tight ${
              entry.type === "attack"
                ? "text-yellow-300"
                : entry.type === "system"
                  ? "text-blue-300"
                  : "text-slate-500"
            }`}
          >
            {entry.message}
          </div>
        ))}
      </div>

      {/* Your field */}
      <div className="bg-slate-900/60 px-3 py-2">
        <div className="flex items-end justify-between gap-2">
          <FieldCard card={you?.activePokemon ?? null} label={translate("activePokemon")} />
          <div>
            <div className="mb-1 text-[10px] text-slate-500">{translate("bench")}</div>
            <div className="flex gap-1">
              {you?.bench.map((c, i) => (
                <button
                  key={c.instanceId}
                  disabled={!mustPromote && !isYourTurn}
                  onClick={() => {
                    if (mustPromote) {
                      sendBattleAction({ action: "promote-bench", benchIndex: i });
                    } else if (isYourTurn && you?.hasRetreated === false && you.activePokemon) {
                      sendBattleAction({ action: "retreat", benchIndex: i });
                    }
                  }}
                  className={mustPromote ? "ring-2 ring-orange-400 rounded-lg" : ""}
                >
                  <FieldCard card={c} small />
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1 text-[10px] text-slate-500">{translate("prizeCards")}</div>
            <PrizeRow count={you?.prizeCards.length ?? 0} total={TCG_RULES.PRIZE_COUNT} />
          </div>
        </div>

        <div className="mt-2 flex gap-3 text-[10px] text-slate-400">
          <span>{translate("deck")}: {you?.deck.length}</span>
          <span>{translate("hand")}: {you?.hand.length}</span>
          {you?.hasAttachedEnergy && (
            <span className="text-yellow-500">{translate("energyAttached")}</span>
          )}
        </div>
      </div>

      {/* Your live camera */}
      <div className="relative flex-1 min-h-[160px]">
        <LiveCamera
          videoRef={videoRef}
          active={active}
          label={translate("yourLive")}
          className="h-full rounded-none border-0"
          overlay={
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
              <div className="aspect-[3/4] h-full max-h-full rounded-xl border-2 border-dashed border-blue-400/50" />
            </div>
          }
        />
        <p className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-white/70">
          {translate("showCardToOpponent")}
        </p>
      </div>

      {/* Actions */}
      <div className="bg-slate-900/95 p-3 backdrop-blur-sm">
        {isEnded ? (
          <button
            onClick={onExit}
            className="w-full rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 py-3 font-semibold text-slate-900"
          >
            {translate("backToLobby")}
          </button>
        ) : mustPromote ? (
          <p className="text-center text-xs text-orange-300">
            {translate("tapBenchToPromote")}
          </p>
        ) : isYourTurn ? (
          <div className="space-y-2">
            {attachMode ? (
              <div className="space-y-2">
                <p className="text-center text-xs text-yellow-300">
                  {translate("chooseEnergyTarget")}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {energyInHand.map(({ card, index }) => (
                    <div key={index} className="flex flex-col gap-1">
                      <button
                        onClick={() => handleAttach(index, "active")}
                        disabled={!you?.activePokemon}
                        className="rounded-lg bg-yellow-500/20 px-3 py-1.5 text-xs text-yellow-200 disabled:opacity-40"
                      >
                        {card.energyType} → {translate("activePokemon")}
                      </button>
                      {you?.bench.map((b, bi) => (
                        <button
                          key={bi}
                          onClick={() => handleAttach(index, "bench", bi)}
                          className="rounded-lg bg-blue-500/20 px-3 py-1.5 text-xs text-blue-200"
                        >
                          {card.energyType} → {b.name}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setAttachMode(false)}
                  className="w-full text-xs text-slate-500"
                >
                  {translate("cancel")}
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap justify-center gap-1.5">
                {canAttach && (
                  <button
                    onClick={() => setAttachMode(true)}
                    className="rounded-lg bg-yellow-500/20 px-3 py-2 text-xs font-medium text-yellow-300"
                  >
                    ⚡ {translate("attachEnergy")}
                  </button>
                )}

                {basicInHand.length > 0 &&
                  (you?.bench.length ?? 0) < TCG_RULES.MAX_BENCH && (
                    <button
                      onClick={() =>
                        sendBattleAction({
                          action: "play-bench",
                          handIndex: basicInHand[0].index,
                        })
                      }
                      className="rounded-lg bg-green-500/20 px-3 py-2 text-xs font-medium text-green-300"
                    >
                      + {translate("playToBench")}
                    </button>
                  )}

                {you?.activePokemon?.attacks.map((atk, i) => {
                  const canUse =
                    !you.hasAttacked &&
                    you.activePokemon &&
                    you.activePokemon.energyAttached.length >= atk.energyCost;
                  return (
                    <button
                      key={i}
                      onClick={() =>
                        sendBattleAction({ action: "attack", attackIndex: i })
                      }
                      disabled={!canUse}
                      className="rounded-lg bg-gradient-to-r from-red-500 to-orange-500 px-3 py-2 text-xs font-semibold text-white disabled:opacity-40"
                    >
                      {atk.name} ({atk.damage}) ⚡{atk.energyCost}
                    </button>
                  );
                })}

                <button
                  onClick={() => sendBattleAction({ action: "end-turn" })}
                  className="rounded-lg border border-white/20 px-3 py-2 text-xs text-slate-300"
                >
                  {translate("pass")}
                </button>
              </div>
            )}
          </div>
        ) : (
          <p className="text-center text-xs text-slate-500">
            {translate("waitingOpponentMove")}
          </p>
        )}
      </div>
    </div>
  );
}
