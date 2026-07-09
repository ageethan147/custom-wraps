import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { Server as SocketIOServer } from "socket.io";
import { v4 as uuidv4 } from "uuid";
import {
  activeBattles,
  buildBattleDeck,
  createBattlePlayer,
  endTurn,
  executeAttack,
  getOnlineCount,
  getQueue,
  initBattleState,
  socketToRoom,
  socketToTrainer,
} from "./src/lib/battle";
import type { BattleCard, CardLanguage, QueuedPlayer } from "./src/types";

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME ?? "localhost";
const port = parseInt(process.env.PORT ?? "3000", 10);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  const io = new SocketIOServer(httpServer, {
    cors: { origin: "*", methods: ["GET", "POST"] },
    path: "/api/socket",
  });

  io.on("connection", (socket) => {
    socket.emit("online-count", getOnlineCount());

    socket.on("join-queue", (data: {
      trainerId: string;
      trainerName: string;
      language: CardLanguage;
      deck: BattleCard[];
    }) => {
      const { trainerId, trainerName, language, deck } = data;

      if (!deck || deck.length < 3) {
        socket.emit("queue-error", { message: "Deck must have at least 3 cards" });
        return;
      }

      socketToTrainer.set(socket.id, trainerId);

      const queue = getQueue(language);
      const existingIdx = queue.findIndex((p) => p.trainerId === trainerId);
      if (existingIdx >= 0) queue.splice(existingIdx, 1);

      const queuedPlayer: QueuedPlayer = {
        socketId: socket.id,
        trainerId,
        trainerName,
        language,
        deck,
        joinedAt: Date.now(),
      };

      if (queue.length > 0) {
        const opponent = queue.shift()!;
        const roomId = uuidv4();

        const player1 = createBattlePlayer(
          trainerId,
          trainerName,
          language,
          deck,
        );
        const player2 = createBattlePlayer(
          opponent.trainerId,
          opponent.trainerName,
          opponent.language,
          opponent.deck,
        );

        const battleState = initBattleState(roomId, player1, player2);
        activeBattles.set(roomId, battleState);
        socketToRoom.set(socket.id, roomId);
        socketToRoom.set(opponent.socketId, roomId);

        socket.join(roomId);
        io.sockets.sockets.get(opponent.socketId)?.join(roomId);

        socket.emit("match-found", { roomId, battleState, yourId: trainerId });
        io.to(opponent.socketId).emit("match-found", {
          roomId,
          battleState,
          yourId: opponent.trainerId,
        });
      } else {
        queue.push(queuedPlayer);
        socket.emit("queue-joined", { position: queue.length, language });
      }

      io.emit("online-count", getOnlineCount());
    });

    socket.on("leave-queue", (data: { trainerId: string; language: CardLanguage }) => {
      const queue = getQueue(data.language);
      const idx = queue.findIndex((p) => p.trainerId === data.trainerId);
      if (idx >= 0) queue.splice(idx, 1);
      io.emit("online-count", getOnlineCount());
    });

    socket.on("battle-action", (data: {
      roomId: string;
      playerId: string;
      action: "attack" | "end-turn";
      attackIndex?: number;
    }) => {
      const { roomId, playerId, action, attackIndex } = data;
      const state = activeBattles.get(roomId);
      if (!state) return;

      let newState = state;
      if (action === "attack" && attackIndex !== undefined) {
        newState = executeAttack(state, playerId, attackIndex);
      } else if (action === "end-turn") {
        newState = endTurn(state, playerId);
      }

      activeBattles.set(roomId, newState);
      io.to(roomId).emit("battle-update", newState);
    });

    // WebRTC signaling for live camera battle
    socket.on("webrtc-offer", (data: { roomId: string; from: string; sdp: unknown }) => {
      socket.to(data.roomId).emit("webrtc-offer", data);
    });

    socket.on("webrtc-answer", (data: { roomId: string; from: string; sdp: unknown }) => {
      socket.to(data.roomId).emit("webrtc-answer", data);
    });

    socket.on("webrtc-ice", (data: { roomId: string; from: string; candidate: unknown }) => {
      socket.to(data.roomId).emit("webrtc-ice", data);
    });

    socket.on("disconnect", () => {
      const roomId = socketToRoom.get(socket.id);
      const trainerId = socketToTrainer.get(socket.id);

      for (const lang of ["zh-TW", "zh-CN", "ja", "en", "ko"]) {
        const queue = getQueue(lang);
        const idx = queue.findIndex((p) => p.socketId === socket.id);
        if (idx >= 0) queue.splice(idx, 1);
      }

      if (roomId && trainerId) {
        const state = activeBattles.get(roomId);
        if (state && state.phase !== "ended") {
          const opponentId = Object.keys(state.players).find((id) => id !== trainerId);
          if (opponentId) {
            const endedState = {
              ...state,
              phase: "ended" as const,
              winner: opponentId,
            };
            activeBattles.set(roomId, endedState);
            io.to(roomId).emit("battle-update", endedState);
            io.to(roomId).emit("opponent-disconnected");
          }
        }
      }

      socketToRoom.delete(socket.id);
      socketToTrainer.delete(socket.id);
      io.emit("online-count", getOnlineCount());
    });
  });

  httpServer.listen(port, () => {
    console.log(`> Poke Battle Hub ready on http://${hostname}:${port}`);
  });
});
