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
import { v4 as uuidv4 } from "uuid";
import { t } from "@/lib/i18n";
import type {
  AppView,
  CardLanguage,
  Deck,
  TrainerProfile,
  UserCard,
} from "@/types";

const STORAGE_KEY = "poke-battle-hub-data";

interface StoredData {
  trainer: TrainerProfile | null;
  cards: UserCard[];
  deck: Deck | null;
  onboarded: boolean;
}

interface AppContextValue {
  trainer: TrainerProfile | null;
  cards: UserCard[];
  deck: Deck | null;
  onboarded: boolean;
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  setLanguage: (language: CardLanguage) => void;
  setTrainerName: (name: string) => void;
  completeOnboarding: (name: string, language: CardLanguage) => void;
  addCard: (card: Omit<UserCard, "id" | "addedAt">) => void;
  deleteCard: (id: string) => void;
  updateDeck: (cardIds: string[]) => void;
  getCardsByLanguage: (language: CardLanguage) => UserCard[];
  translate: (key: Parameters<typeof t>[1]) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadStoredData(): StoredData {
  if (typeof window === "undefined") {
    return { trainer: null, cards: [], deck: null, onboarded: false };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { trainer: null, cards: [], deck: null, onboarded: false };
    return JSON.parse(raw) as StoredData;
  } catch {
    return { trainer: null, cards: [], deck: null, onboarded: false };
  }
}

function saveStoredData(data: StoredData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [trainer, setTrainer] = useState<TrainerProfile | null>(null);
  const [cards, setCards] = useState<UserCard[]>([]);
  const [deck, setDeck] = useState<Deck | null>(null);
  const [onboarded, setOnboarded] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>("home");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const data = loadStoredData();
    setTrainer(data.trainer);
    setCards(data.cards);
    setDeck(data.deck);
    setOnboarded(data.onboarded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveStoredData({ trainer, cards, deck, onboarded });
  }, [trainer, cards, deck, onboarded, hydrated]);

  const locale = trainer?.language ?? "zh-TW";

  const translate = useCallback(
    (key: Parameters<typeof t>[1]) => t(locale, key),
    [locale],
  );

  const completeOnboarding = useCallback((name: string, language: CardLanguage) => {
    const newTrainer: TrainerProfile = {
      id: uuidv4(),
      name,
      language,
    };
    setTrainer(newTrainer);
    setOnboarded(true);
    setCurrentView("home");
  }, []);

  const setLanguage = useCallback((language: CardLanguage) => {
    setTrainer((prev) => (prev ? { ...prev, language } : prev));
  }, []);

  const setTrainerName = useCallback((name: string) => {
    setTrainer((prev) => (prev ? { ...prev, name } : prev));
  }, []);

  const addCard = useCallback(
    (card: Omit<UserCard, "id" | "addedAt">) => {
      const newCard: UserCard = {
        ...card,
        id: uuidv4(),
        addedAt: Date.now(),
        language: card.language ?? trainer?.language ?? "zh-TW",
      };
      setCards((prev) => [...prev, newCard]);
    },
    [trainer?.language],
  );

  const deleteCard = useCallback((id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
    setDeck((prev) =>
      prev
        ? { ...prev, cardIds: prev.cardIds.filter((cid) => cid !== id) }
        : null,
    );
  }, []);

  const updateDeck = useCallback(
    (cardIds: string[]) => {
      if (!trainer) return;
      setDeck({
        id: deck?.id ?? uuidv4(),
        name: `${trainer.name}'s Deck`,
        language: trainer.language,
        cardIds,
      });
    },
    [trainer, deck?.id],
  );

  const getCardsByLanguage = useCallback(
    (language: CardLanguage) => cards.filter((c) => c.language === language),
    [cards],
  );

  const value = useMemo(
    () => ({
      trainer,
      cards,
      deck,
      onboarded,
      currentView,
      setCurrentView,
      setLanguage,
      setTrainerName,
      completeOnboarding,
      addCard,
      deleteCard,
      updateDeck,
      getCardsByLanguage,
      translate,
    }),
    [
      trainer,
      cards,
      deck,
      onboarded,
      currentView,
      setLanguage,
      setTrainerName,
      completeOnboarding,
      addCard,
      deleteCard,
      updateDeck,
      getCardsByLanguage,
      translate,
    ],
  );

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-yellow-400 border-t-transparent" />
      </div>
    );
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
