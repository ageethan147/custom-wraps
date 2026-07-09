"use client";

import { useApp } from "@/contexts/AppContext";
import { CARD_LANGUAGES } from "@/types";

export function HomeView() {
  const { trainer, cards, deck, setCurrentView, translate, setLanguage } = useApp();

  const langInfo = CARD_LANGUAGES.find((l) => l.code === trainer?.language);
  const langCards = cards.filter((c) => c.language === trainer?.language);

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-8 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-blue-900/30 p-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">
              {langInfo?.flag} {trainer?.name}
            </h1>
            <p className="mt-1 text-slate-400">{translate("appTagline")}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-yellow-400">{langCards.length}</div>
            <div className="text-xs text-slate-500">{translate("myCollection")}</div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <StatCard
            label={translate("myCollection")}
            value={langCards.length}
            icon="📚"
            onClick={() => setCurrentView("collection")}
          />
          <StatCard
            label={translate("myDeck")}
            value={deck?.cardIds.length ?? 0}
            icon="🃏"
            onClick={() => setCurrentView("deck")}
          />
          <StatCard
            label={translate("battleLobby")}
            value="→"
            icon="⚔️"
            onClick={() => setCurrentView("lobby")}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-200">
          {translate("language")}
        </h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {CARD_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`rounded-xl border p-3 text-center transition-all ${
                trainer?.language === lang.code
                  ? "border-yellow-400 bg-yellow-400/10"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="text-2xl">{lang.flag}</div>
              <div className="mt-1 text-xs text-slate-400">{lang.nativeLabel}</div>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          {translate("sameLanguageOnly")}
        </p>
      </div>

      {langCards.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-4 text-lg font-semibold text-slate-200">
            {translate("myCollection")}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {langCards.slice(0, 8).map((card) => (
              <div
                key={card.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-slate-800/50"
              >
                {card.imageData ? (
                  <img
                    src={card.imageData}
                    alt={card.name}
                    className="aspect-[3/4] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[3/4] items-center justify-center bg-slate-700 text-4xl">
                    🃏
                  </div>
                )}
                <div className="p-2">
                  <div className="truncate text-sm font-medium">{card.name}</div>
                  <div className="text-xs text-slate-500">HP {card.hp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  onClick,
}: {
  label: string;
  value: string | number;
  icon: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-xl border border-white/10 bg-white/5 p-4 text-left transition-all hover:border-yellow-400/30 hover:bg-yellow-400/5"
    >
      <div className="text-2xl">{icon}</div>
      <div className="mt-2 text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </button>
  );
}
