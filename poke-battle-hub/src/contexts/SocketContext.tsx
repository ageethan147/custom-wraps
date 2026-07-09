"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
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
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [searching, setSearching] = useState(false);
  const [battleState, setBattleState] = useState<BattleState | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [yourPlayerId, setYourPlayerId] = useState<string | null>(null);
  const [onlineCount, setOnlineCount] = useState<Record<string, number>>({});

  useEffect(() => {
    const socket = io({
      path: "/api/socket",
      autoConnect: true,
    });
    socketRef.current = socket;

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on("online-count", (count: Record<string, number>) => {
      setOnlineCount(count);
    });

    socket.on("queue-joined", () => {
      setSearching(true);
    });

    socket.on("queue-error", () => {
      setSearching(false);
    });

    socket.on(
      "match-found",
      (data: { roomId: string; battleState: BattleState; yourId: string }) => {
        setSearching(false);
        setRoomId(data.roomId);
        setBattleState(data.battleState);
        setYourPlayerId(data.yourId);
      },
    );

    socket.on("battle-update", (state: BattleState) => {
      setBattleState(state);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const joinQueue = useCallback(
    (
      trainerId: string,
      trainerName: string,
      language: CardLanguage,
      deck: BattleCard[],
    ) => {
      socketRef.current?.emit("join-queue", {
        trainerId,
        trainerName,
        language,
        deck,
      });
      setSearching(true);
    },
    [],
  );

  const leaveQueue = useCallback(
    (trainerId: string, language: CardLanguage) => {
      socketRef.current?.emit("leave-queue", { trainerId, language });
      setSearching(false);
    },
    [],
  );

  const sendBattleAction = useCallback(
    (action: "attack" | "end-turn", attackIndex?: number) => {
      if (!roomId || !yourPlayerId) return;
      socketRef.current?.emit("battle-action", {
        roomId,
        playerId: yourPlayerId,
        action,
        attackIndex,
      });
    },
    [roomId, yourPlayerId],
  );

  const resetBattle = useCallback(() => {
    setBattleState(null);
    setRoomId(null);
    setYourPlayerId(null);
    setSearching(false);
  }, []);

  const value = useMemo(
    () => ({
      socket: socketRef.current,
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
