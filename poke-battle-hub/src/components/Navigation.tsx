"use client";

import { useApp } from "@/contexts/AppContext";
import { useSocket } from "@/contexts/SocketContext";
import { CARD_LANGUAGES } from "@/types";
import type { AppView } from "@/types";

const NAV_ITEMS: { view: AppView; icon: string; labelKey: "myCollection" | "myDeck" | "battleLobby" | "settings" }[] = [
  { view: "home", icon: "🏠", labelKey: "settings" },
  { view: "collection", icon: "📚", labelKey: "myCollection" },
  { view: "deck", icon: "🃏", labelKey: "myDeck" },
  { view: "lobby", icon: "⚔️", labelKey: "battleLobby" },
];

export function Navigation() {
  const { trainer, currentView, setCurrentView, translate } = useApp();
  const { connected } = useSocket();

  const langInfo = CARD_LANGUAGES.find((l) => l.code === trainer?.language);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button
          onClick={() => setCurrentView("home")}
          className="flex items-center gap-2"
        >
          <span className="text-2xl">⚡</span>
          <span className="hidden font-bold text-yellow-400 sm:block">
            {translate("appName")}
          </span>
        </button>

        <nav className="flex items-center gap-1">
          {NAV_ITEMS.filter((item) => item.view !== "home").map((item) => (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-all ${
                currentView === item.view
                  ? "bg-yellow-400/20 text-yellow-300"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              <span className="hidden md:inline">{translate(item.labelKey)}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className={`h-2 w-2 rounded-full ${connected ? "bg-green-400" : "bg-red-400"}`}
            title={connected ? translate("connected") : translate("disconnected")}
          />
          {trainer && (
            <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5">
              <span>{langInfo?.flag}</span>
              <span className="text-sm font-medium text-slate-200">
                {trainer.name}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
