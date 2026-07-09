"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { CARD_LANGUAGES } from "@/types";

export function OnboardingScreen() {
  const { completeOnboarding, translate } = useApp();
  const [name, setName] = useState("");
  const [language, setLanguage] = useState(CARD_LANGUAGES[0].code);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    completeOnboarding(name.trim(), language);
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 pokeball-bg">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 via-white to-red-500 p-1 animate-float">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-900 text-4xl">
              ⚡
            </div>
          </div>
          <h1 className="text-3xl font-bold text-yellow-400">
            {translate("appName")}
          </h1>
          <p className="mt-2 text-slate-400">{translate("appTagline")}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 backdrop-blur-sm"
        >
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-slate-300">
              {translate("selectLanguage")}
            </label>
            <p className="mb-3 text-xs text-slate-500">
              {translate("selectLanguageDesc")}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CARD_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                    language === lang.code
                      ? "border-yellow-400 bg-yellow-400/10 text-yellow-300"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20"
                  }`}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <div className="font-medium">{lang.nativeLabel}</div>
                    <div className="text-xs text-slate-500">{lang.label}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label
              htmlFor="trainer-name"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              {translate("trainerName")}
            </label>
            <input
              id="trainer-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={translate("trainerNamePlaceholder")}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20"
              maxLength={20}
            />
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 py-3 font-bold text-slate-900 transition-all hover:from-yellow-300 hover:to-yellow-400 disabled:cursor-not-allowed disabled:opacity-40 animate-pulse-glow"
          >
            {translate("startJourney")}
          </button>
        </form>
      </div>
    </div>
  );
}
