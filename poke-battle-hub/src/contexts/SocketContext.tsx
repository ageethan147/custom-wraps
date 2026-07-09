"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { io, type Socket } from "socket.io-client";
import type { BattleCard, BattleState, CardLanguage } from "@/types";

interface SocketContextValue {
  socket: Socket | null;
  connected: boolean;
  searching: boolean;
  battleState: BattleState | null;
  roomId: string | null;
  yourPlayerId: string | null;
  onlineCount: Record<string, number>;
  joinQueue: (
    trainerId: string,
    trainerName: string,
    language: CardLanguage,
    deck: BattleCard[],
  ) => void;
  leaveQueue: (trainerId: string, language: CardLanguage) => void;
  sendBattleAction: (
    action: "attack" | "end-turn",
    attackIndex?: number,
  ) => void;
  resetBattle: () => void;
}

const SocketContext = createContext<SocketContextValue | null>(null);

export function SocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [searching, setSearching] = useState(false);
  const [battleState, setBattleState] = useState<BattleState | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [yourPlayerId, setYourPlayerId] = useState<string | null>(null);
  const [onlineCount, setOnlineCount] = useState<Record<string, number>>({});

  useEffect(() => {
    const s = io({
      path: "/api/socket",
      autoConnect: true,
    });
    setSocket(s);

    s.on("connect", () => setConnected(true));
    s.on("disconnect", () => setConnected(false));

    s.on("online-count", (count: Record<string, number>) => {
      setOnlineCount(count);
    });

    s.on("queue-joined", () => {
      setSearching(true);
    });

    s.on("queue-error", () => {
      setSearching(false);
    });

    s.on(
      "match-found",
      (data: { roomId: string; battleState: BattleState; yourId: string }) => {
        setSearching(false);
        setRoomId(data.roomId);
        setBattleState(data.battleState);
        setYourPlayerId(data.yourId);
      },
    );

    s.on("battle-update", (state: BattleState) => {
      setBattleState(state);
    });

    return () => {
      s.disconnect();
    };
  }, []);

  const joinQueue = useCallback(
    (
      trainerId: string,
      trainerName: string,
      language: CardLanguage,
      deck: BattleCard[],
    ) => {
      socket?.emit("join-queue", {
        trainerId,
        trainerName,
        language,
        deck,
      });
      setSearching(true);
    },
    [socket],
  );

  const leaveQueue = useCallback(
    (trainerId: string, language: CardLanguage) => {
      socket?.emit("leave-queue", { trainerId, language });
      setSearching(false);
    },
    [socket],
  );

  const sendBattleAction = useCallback(
    (action: "attack" | "end-turn", attackIndex?: number) => {
      if (!roomId || !yourPlayerId) return;
      socket?.emit("battle-action", {
        roomId,
        playerId: yourPlayerId,
        action,
        attackIndex,
      });
    },
    [socket, roomId, yourPlayerId],
  );

  const resetBattle = useCallback(() => {
    setBattleState(null);
    setRoomId(null);
    setYourPlayerId(null);
    setSearching(false);
  }, []);

  const value = useMemo(
    () => ({
      socket,
      connected,
      searching,
      battleState,
      roomId,
      yourPlayerId,
      onlineCount,
      joinQueue,
      leaveQueue,
      sendBattleAction,
      resetBattle,
    }),
    [
      socket,
      connected,
      searching,
      battleState,
      roomId,
      yourPlayerId,
      onlineCount,
      joinQueue,
      leaveQueue,
      sendBattleAction,
      resetBattle,
    ],
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
}

export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error("useSocket must be used within SocketProvider");
  return ctx;
}
