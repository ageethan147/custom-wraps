"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";

export function DeckView() {
  const { trainer, cards, deck, updateDeck, translate } = useApp();
  const [selectedIds, setSelectedIds] = useState<string[]>(deck?.cardIds ?? []);

  const langCards = cards.filter(
    (c) => c.language === trainer?.language && c.type === "pokemon",
  );

  const toggleCard = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id],
    );
  };

  const handleSave = () => {
    updateDeck(selectedIds);
  };

  const isValid = selectedIds.length >= 3;

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {translate("deckBuilder")}
          </h1>
          <p className="text-sm text-slate-400">{translate("deckBuilderDesc")}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-yellow-400">
            {selectedIds.length}
          </div>
          <div className="text-xs text-slate-500">{translate("cardsInDeck")}</div>
        </div>
      </div>

      {!isValid && (
        <div className="mb-4 rounded-xl border border-yellow-400/30 bg-yellow-400/10 px-4 py-3 text-sm text-yellow-300">
          {translate("minDeckSize")}
        </div>
      )}

      {langCards.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/20 py-16 text-center">
          <p className="text-slate-400">{translate("noCardsDesc")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {langCards.map((card) => {
            const inDeck = selectedIds.includes(card.id);
            return (
              <button
                key={card.id}
                onClick={() => toggleCard(card.id)}
                className={`overflow-hidden rounded-xl border text-left transition-all ${
                  inDeck
                    ? "border-yellow-400 bg-yellow-400/10 ring-2 ring-yellow-400/30"
                    : "border-white/10 bg-slate-800/50 hover:border-white/20"
                }`}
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
                  <div className="text-sm font-medium">{card.name}</div>
                  <div className="text-xs text-slate-500">
                    {inDeck ? translate("removeFromDeck") : translate("addToDeck")}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleSave}
          disabled={!isValid}
          className="rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 px-8 py-3 font-semibold text-slate-900 disabled:opacity-40"
        >
          {translate("saveDeck")}
        </button>
      </div>
    </div>
  );
}
