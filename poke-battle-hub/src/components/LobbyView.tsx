"use client";

import { useApp } from "@/contexts/AppContext";
import { useSocket } from "@/contexts/SocketContext";
import { buildBattleDeck } from "@/lib/battle";
import { CARD_LANGUAGES, TCG_RULES } from "@/types";

export function LobbyView() {
  const { trainer, cards, deck, translate } = useApp();
  const {
    connected,
    searching,
    onlineCount,
    joinQueue,
    leaveQueue,
  } = useSocket();

  const langInfo = CARD_LANGUAGES.find((l) => l.code === trainer?.language);
  const deckCards = deck
    ? cards.filter((c) => deck.cardIds.includes(c.id))
    : [];
  const canBattle = deckCards.length >= TCG_RULES.MIN_SCANNED_CARDS;

  const handleFindOpponent = () => {
    if (!trainer || !canBattle) return;
    const battleDeck = buildBattleDeck(deckCards);
    joinQueue(trainer.id, trainer.name, trainer.language, battleDeck);
  };

  const handleCancel = () => {
    if (!trainer) return;
    leaveQueue(trainer.id, trainer.language);
  };

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white">
          {langInfo?.flag} {translate("battleLobby")}
        </h1>
        <p className="mt-2 text-slate-400">{translate("findOpponentDesc")}</p>
      </div>

      <div className="mb-6 flex items-center justify-center gap-2">
        <div
          className={`h-2.5 w-2.5 rounded-full ${connected ? "bg-green-400 animate-pulse" : "bg-red-400"}`}
        />
        <span className="text-sm text-slate-400">
          {connected ? translate("connected") : translate("disconnected")}
        </span>
      </div>

      <div className="mb-8 rounded-2xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="mb-4 text-center text-sm font-medium text-slate-400">
          {translate("onlineTrainers")}
        </h2>
        <div className="grid grid-cols-5 gap-3">
          {CARD_LANGUAGES.map((lang) => (
            <div
              key={lang.code}
              className={`rounded-xl border p-3 text-center ${
                trainer?.language === lang.code
                  ? "border-yellow-400 bg-yellow-400/10"
                  : "border-white/10"
              }`}
            >
              <div className="text-xl">{lang.flag}</div>
              <div className="mt-1 text-lg font-bold text-white">
                {onlineCount[lang.code] ?? 0}
              </div>
              <div className="text-xs text-slate-500">{lang.nativeLabel}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-slate-500">
          {translate("sameLanguageOnly")}
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-8 text-center">
        {searching ? (
          <>
            <div className="mx-auto mb-4 h-16 w-16 animate-spin rounded-full border-4 border-yellow-400 border-t-transparent" />
            <h2 className="text-xl font-semibold text-yellow-300">
              {translate("searching")}
            </h2>
            <p className="mt-2 text-slate-400">{translate("searchingDesc")}</p>
            <button
              onClick={handleCancel}
              className="mt-6 rounded-xl border border-white/20 px-6 py-2 text-slate-300 hover:bg-white/5"
            >
              {translate("cancelSearch")}
            </button>
          </>
        ) : (
          <>
            <div className="mb-4 text-5xl">⚔️</div>
            <h2 className="text-xl font-semibold text-white">
              {translate("findOpponent")}
            </h2>
            <p className="mt-2 text-slate-400">
              {langInfo?.flag} {langInfo?.nativeLabel} · {deckCards.length}{" "}
              {translate("cardsInDeck")}
            </p>

            {!canBattle && (
              <p className="mt-3 text-sm text-red-400">
                {translate("minDeckSize")}
              </p>
            )}

            <button
              onClick={handleFindOpponent}
              disabled={!canBattle || !connected}
              className="mt-6 rounded-xl bg-gradient-to-r from-red-500 to-red-600 px-10 py-3 text-lg font-bold text-white transition-all hover:from-red-400 disabled:opacity-40 animate-pulse-glow"
            >
              {translate("findOpponent")}
            </button>
          </>
        )}
      </div>

      {deckCards.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-3 text-sm font-medium text-slate-400">
            {translate("myDeck")}
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {deckCards.map((card) => (
              <div
                key={card.id}
                className="flex-shrink-0 w-20 overflow-hidden rounded-lg border border-white/10"
              >
                {card.imageData ? (
                  <img
                    src={card.imageData}
                    alt={card.name}
                    className="aspect-[3/4] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[3/4] items-center justify-center bg-slate-700 text-2xl">
                    🃏
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
