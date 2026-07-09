"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/contexts/AppContext";
import { useSocket } from "@/contexts/SocketContext";
import { useLiveCamera } from "@/hooks/useLiveCamera";
import { useWebRTC } from "@/hooks/useWebRTC";
import { LiveCamera } from "@/components/LiveCamera";
import type { BattleState } from "@/types";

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
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-red-500/30 bg-black">
      {stream ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full min-h-[180px] items-center justify-center bg-slate-900">
          <div className="text-center">
            <div className="mx-auto mb-2 h-8 w-8 animate-spin rounded-full border-4 border-red-400 border-t-transparent" />
            <p className="text-xs text-slate-500">Connecting...</p>
          </div>
        </div>
      )}
    </div>
  );
}

export function BattleView({ battleState, onExit }: BattleViewProps) {
  const { translate } = useApp();
  const { socket, roomId, yourPlayerId, sendBattleAction } = useSocket();
  const { videoRef, stream, active, start } = useLiveCamera({
    facingMode: "environment",
  });

  const opponentId =
    Object.keys(battleState.players).find((id) => id !== yourPlayerId) ??
    null;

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

  const handleAttack = (index: number) => {
    if (!isYourTurn || isEnded) return;
    sendBattleAction("attack", index);
  };

  const handleEndTurn = () => {
    if (!isYourTurn || isEnded) return;
    sendBattleAction("end-turn");
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col bg-black">
      {/* Turn banner */}
      <div className="z-10 bg-slate-900/90 px-4 py-2 text-center backdrop-blur-sm">
        {isEnded ? (
          <span className="text-lg font-bold text-yellow-400">
            {youWon ? translate("youWin") : translate("youLose")}
          </span>
        ) : (
          <span
            className={`text-sm font-semibold ${
              isYourTurn ? "text-green-400" : "text-red-400"
            }`}
          >
            {isYourTurn ? translate("yourTurn") : translate("opponentTurn")}
            {" · "}
            {opponent?.name}
            {" · "}
            {translate("prizeCards")}: {you?.prizeCards ?? 0} vs{" "}
            {opponent?.prizeCards ?? 0}
          </span>
        )}
      </div>

      {/* Opponent live feed */}
      <div className="relative flex-1">
        <div className="absolute left-3 top-3 z-10 rounded-lg bg-red-500/80 px-3 py-1 text-xs font-bold text-white">
          {translate("opponentLive")} · {opponent?.name}
          {videoConnected && " ✓"}
        </div>
        <RemoteVideo stream={remoteStream} />
      </div>

      {/* Battle log strip */}
      <div className="max-h-16 overflow-y-auto bg-slate-900/95 px-4 py-2 scrollbar-thin">
        {battleState.log.slice(-3).map((entry) => (
          <div key={entry.id} className="text-xs text-slate-400">
            {entry.message}
          </div>
        ))}
      </div>

      {/* Your live camera — point at your card */}
      <div className="relative h-[45vh] min-h-[220px]">
        <LiveCamera
          videoRef={videoRef}
          active={active}
          label={translate("yourLive")}
          className="h-full rounded-none border-0"
          overlay={
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
              <div className="aspect-[3/4] h-full max-h-full rounded-xl border-2 border-dashed border-blue-400/60" />
            </div>
          }
        />
        <p className="absolute bottom-14 left-0 right-0 text-center text-xs text-white/80 drop-shadow">
          {translate("showCardToOpponent")}
        </p>
      </div>

      {/* Action bar */}
      <div className="bg-slate-900/95 p-4 backdrop-blur-sm">
        {!isEnded && isYourTurn && you?.activePokemon && (
          <div className="flex flex-wrap justify-center gap-2">
            {you.activePokemon.attacks.map((atk, i) => (
              <button
                key={i}
                onClick={() => handleAttack(i)}
                className="rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white"
              >
                {atk.name} ({atk.damage})
              </button>
            ))}
            <button
              onClick={handleEndTurn}
              className="rounded-xl border border-white/20 px-5 py-2.5 text-sm text-slate-300"
            >
              {translate("pass")}
            </button>
          </div>
        )}

        {isEnded && (
          <button
            onClick={onExit}
            className="w-full rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 py-3 font-semibold text-slate-900"
          >
            {translate("backToLobby")}
          </button>
        )}

        {!isEnded && !isYourTurn && (
          <p className="text-center text-sm text-slate-500">
            {translate("waitingOpponentMove")}
          </p>
        )}
      </div>
    </div>
  );
}
