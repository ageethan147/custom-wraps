"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import type { Attack, CardType } from "@/types";

interface CardUploadFormProps {
  onClose: () => void;
}

const ENERGY_TYPES = ["Fire", "Water", "Grass", "Electric", "Psychic", "Fighting", "Dark", "Metal", "Fairy", "Dragon", "Colorless"];
const RARITIES = ["Common", "Uncommon", "Rare", "Ultra Rare", "Secret Rare"];

export function CardUploadForm({ onClose }: CardUploadFormProps) {
  const { trainer, addCard, translate } = useApp();
  const [name, setName] = useState("");
  const [type, setType] = useState<CardType>("pokemon");
  const [hp, setHp] = useState(60);
  const [energyType, setEnergyType] = useState("Colorless");
  const [rarity, setRarity] = useState("Common");
  const [cardSetName, setCardSetName] = useState("");
  const [imageData, setImageData] = useState("");
  const [attacks, setAttacks] = useState<Attack[]>([
    { name: "Tackle", damage: 20, energyCost: 1 },
  ]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setImageData(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const addAttackField = () => {
    setAttacks([...attacks, { name: "", damage: 0, energyCost: 1 }]);
  };

  const updateAttack = (index: number, field: keyof Attack, value: string | number) => {
    const updated = [...attacks];
    updated[index] = { ...updated[index], [field]: value };
    setAttacks(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addCard({
      name: name.trim(),
      language: trainer!.language,
      type,
      hp: type === "pokemon" ? hp : 0,
      maxHp: type === "pokemon" ? hp : 0,
      imageData,
      attacks: type === "pokemon" ? attacks.filter((a) => a.name.trim()) : [],
      energyType,
      rarity,
      setName: cardSetName.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-slate-900 p-6 scrollbar-thin"
      >
        <h2 className="mb-1 text-xl font-bold text-white">
          {translate("uploadCard")}
        </h2>
        <p className="mb-6 text-sm text-slate-400">{translate("uploadCardDesc")}</p>

        <div className="mb-4">
          <label className="mb-2 block text-sm text-slate-300">
            {translate("uploadCard")}
          </label>
          <div className="flex gap-4">
            <label className="flex h-40 w-32 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/20 bg-white/5 transition-all hover:border-yellow-400/50">
              {imageData ? (
                <img src={imageData} alt="preview" className="h-full w-full rounded-xl object-cover" />
              ) : (
                <>
                  <span className="text-3xl">📷</span>
                  <span className="mt-1 text-xs text-slate-500">Upload</span>
                </>
              )}
              <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleImageUpload} />
            </label>
            <div className="flex-1 space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={translate("cardName")}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none focus:border-yellow-400/50"
                required
              />
              <select
                value={type}
                onChange={(e) => setType(e.target.value as CardType)}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none"
              >
                <option value="pokemon">{translate("pokemon")}</option>
                <option value="trainer">{translate("trainer")}</option>
                <option value="energy">{translate("energy")}</option>
              </select>
              {type === "pokemon" && (
                <input
                  type="number"
                  value={hp}
                  onChange={(e) => setHp(Number(e.target.value))}
                  placeholder={translate("hp")}
                  min={10}
                  max={340}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none"
                />
              )}
            </div>
          </div>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-slate-400">{translate("energyType")}</label>
            <select
              value={energyType}
              onChange={(e) => setEnergyType(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
            >
              {ENERGY_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">{translate("rarity")}</label>
            <select
              value={rarity}
              onChange={(e) => setRarity(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
            >
              {RARITIES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        <input
          type="text"
          value={cardSetName}
          onChange={(e) => setCardSetName(e.target.value)}
          placeholder={translate("setName")}
          className="mb-4 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-white outline-none"
        />

        {type === "pokemon" && (
          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-slate-300">{translate("attackName")}</label>
              <button
                type="button"
                onClick={addAttackField}
                className="text-xs text-yellow-400 hover:text-yellow-300"
              >
                + {translate("addAttack")}
              </button>
            </div>
            {attacks.map((atk, i) => (
              <div key={i} className="mb-2 grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={atk.name}
                  onChange={(e) => updateAttack(i, "name", e.target.value)}
                  placeholder={translate("attackName")}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                />
                <input
                  type="number"
                  value={atk.damage}
                  onChange={(e) => updateAttack(i, "damage", Number(e.target.value))}
                  placeholder={translate("damage")}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                />
                <input
                  type="number"
                  value={atk.energyCost}
                  onChange={(e) => updateAttack(i, "energyCost", Number(e.target.value))}
                  placeholder={translate("energyCost")}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white"
                />
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-white/10 py-2.5 text-slate-300 hover:bg-white/5"
          >
            {translate("cancel")}
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-gradient-to-r from-yellow-400 to-yellow-500 py-2.5 font-semibold text-slate-900"
          >
            {translate("saveCard")}
          </button>
        </div>
      </form>
    </div>
  );
}
