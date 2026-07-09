"use client";

import { AppProvider } from "@/contexts/AppContext";
import { SocketProvider } from "@/contexts/SocketContext";
import { PokeBattleApp } from "@/components/PokeBattleApp";

export default function Home() {
  return (
    <AppProvider>
      <SocketProvider>
        <PokeBattleApp />
      </SocketProvider>
    </AppProvider>
  );
}
