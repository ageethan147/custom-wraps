"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { CardUploadForm } from "@/components/CardUploadForm";
import { CARD_LANGUAGES } from "@/types";

export function CollectionView() {
  const { trainer, cards, deleteCard, translate } = useApp();
  const [showUpload, setShowUpload] = useState(false);

  const langCards = cards.filter((c) => c.language === trainer?.language);
  const langInfo = CARD_LANGUAGES.find((l) => l.code === trainer?.language);

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {langInfo?.flag} {translate("myCollection")}
          </h1>
          <p className="text-sm text-slate-400">
            {langInfo?.nativeLabel} · {langCards.length} cards
          </p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 px-5 py-2.5 font-semibold text-slate-900 transition-all hover:from-yellow-300"
        >
          + {translate("uploadCard")}
        </button>
      </div>

      {showUpload && (
        <CardUploadForm onClose={() => setShowUpload(false)} />
      )}

      {langCards.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 py-20">
          <div className="mb-4 text-6xl">📷</div>
          <h2 className="text-xl font-semibold text-slate-300">
            {translate("noCards")}
          </h2>
          <p className="mt-2 text-slate-500">{translate("noCardsDesc")}</p>
          <button
            onClick={() => setShowUpload(true)}
            className="mt-6 rounded-xl bg-yellow-400/20 px-6 py-2 text-yellow-300 transition-all hover:bg-yellow-400/30"
          >
            {translate("uploadCard")}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {langCards.map((card) => (
            <div
              key={card.id}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-slate-800/50 transition-all hover:border-yellow-400/30"
            >
              {card.imageData ? (
                <img
                  src={card.imageData}
                  alt={card.name}
                  className="aspect-[3/4] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[3/4] items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800 text-5xl">
                  🃏
                </div>
              )}
              <div className="card-shine absolute inset-0 pointer-events-none" />
              <div className="p-3">
                <div className="font-semibold text-white">{card.name}</div>
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                  <span className="rounded bg-red-500/20 px-1.5 py-0.5 text-red-300">
                    HP {card.hp}
                  </span>
                  <span>{card.energyType}</span>
                </div>
                {card.attacks.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {card.attacks.map((atk, i) => (
                      <div key={i} className="text-xs text-slate-500">
                        {atk.name} · {atk.damage} dmg
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => deleteCard(card.id)}
                className="absolute right-2 top-2 rounded-lg bg-red-500/80 px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
              >
                {translate("deleteCard")}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
