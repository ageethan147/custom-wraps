"use client";

import { useApp } from "@/contexts/AppContext";
import { useSocket } from "@/contexts/SocketContext";
import { OnboardingScreen } from "@/components/OnboardingScreen";
import { Navigation } from "@/components/Navigation";
import { HomeView } from "@/components/HomeView";
import { CollectionView } from "@/components/CollectionView";
import { DeckView } from "@/components/DeckView";
import { LobbyView } from "@/components/LobbyView";
import { BattleView } from "@/components/BattleView";
import { useEffect } from "react";

export function PokeBattleApp() {
  const { onboarded, currentView, setCurrentView } = useApp();
  const { battleState, resetBattle } = useSocket();

  useEffect(() => {
    if (battleState && currentView !== "battle") {
      setCurrentView("battle");
    }
    if (!battleState && currentView === "battle") {
      setCurrentView("lobby");
    }
  }, [battleState, currentView, setCurrentView]);

  if (!onboarded) {
    return <OnboardingScreen />;
  }

  const inBattle = currentView === "battle" && battleState;

  return (
    <div className="flex min-h-screen flex-col pokeball-bg">
      {!inBattle && <Navigation />}
      <main className={`flex-1 overflow-auto ${inBattle ? "" : ""}`}>
        {currentView === "home" && <HomeView />}
        {currentView === "collection" && <CollectionView />}
        {currentView === "deck" && <DeckView />}
        {currentView === "lobby" && <LobbyView />}
        {currentView === "battle" && battleState && (
          <BattleView
            battleState={battleState}
            onExit={() => {
              resetBattle();
              setCurrentView("lobby");
            }}
          />
        )}
      </main>
    </div>
  );
}
