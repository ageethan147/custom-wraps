"use client";

import { useState } from "react";
import { filterEstates, getEstateStats } from "@/data/estates";
import {
  Estate,
  UnitType,
  Region,
  HousingType,
  REGION_LABELS,
  HOUSING_TYPE_LABELS,
} from "@/types";

interface EstateSelectorProps {
  selectedEstateId: string | null;
  selectedUnitTypeId: string | null;
  onSelectEstate: (estateId: string) => void;
  onSelectUnitType: (unitTypeId: string) => void;
}

export default function EstateSelector({
  selectedEstateId,
  selectedUnitTypeId,
  onSelectEstate,
  onSelectUnitType,
}: EstateSelectorProps) {
  const [region, setRegion] = useState<Region | "all">("all");
  const [housingType, setHousingType] = useState<HousingType | "all">("all");
  const [search, setSearch] = useState("");
  const stats = getEstateStats();

  const filteredEstates = filterEstates(
    region === "all" ? undefined : region,
    housingType === "all" ? undefined : housingType,
    search || undefined
  );

  const selectedEstate =
    filteredEstates.find((e) => e.id === selectedEstateId) ||
    (selectedEstateId
      ? filterEstates(undefined, undefined, undefined).find(
          (e) => e.id === selectedEstateId
        )
      : null);

  const regions: (Region | "all")[] = [
    "all",
    "hk-island",
    "kowloon",
    "new-territories",
  ];
  const housingTypes: (HousingType | "all")[] = [
    "all",
    "private",
    "public-housing",
    "hos",
    "village-house",
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-blue-50 border border-blue-100 p-3 text-xs text-blue-700 leading-relaxed">
        全港 <strong>{stats.total}</strong> 個屋苑 ·{" "}
        <strong>{stats.unitTypes}</strong> 種單位 · 香港島{" "}
        {stats.byRegion["hk-island"]} · 九龍 {stats.byRegion.kowloon} · 新界{" "}
        {stats.byRegion["new-territories"]}
      </div>

      <div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜尋屋苑、地區、發展商..."
          className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">
          選擇區域
        </label>
        <div className="flex flex-wrap gap-1.5">
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                region === r
                  ? "bg-blue-600 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {r === "all" ? "全部" : REGION_LABELS[r]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">
          選擇類型
        </label>
        <div className="flex flex-wrap gap-1.5">
          {housingTypes.map((t) => (
            <button
              key={t}
              onClick={() => setHousingType(t)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                housingType === t
                  ? "bg-emerald-600 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              {t === "all" ? "全部" : HOUSING_TYPE_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">
          選擇屋苑 ({filteredEstates.length})
        </label>
        <div className="grid gap-2 max-h-[300px] overflow-y-auto pr-1">
          {filteredEstates.map((estate: Estate) => (
            <button
              key={estate.id}
              onClick={() => onSelectEstate(estate.id)}
              className={`rounded-lg border p-3 text-left transition-all ${
                selectedEstateId === estate.id
                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                  : "border-stone-200 bg-white hover:border-stone-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-stone-800 truncate">
                  {estate.name}
                </span>
                <span className="shrink-0 rounded-full bg-stone-100 px-2 py-0.5 text-[10px] text-stone-500">
                  {HOUSING_TYPE_LABELS[estate.housingType]}
                </span>
              </div>
              <div className="text-xs text-stone-500">
                {REGION_LABELS[estate.region]} · {estate.district} ·{" "}
                {estate.developer}
              </div>
              <div className="mt-1 text-xs text-stone-400">
                {estate.unitTypes.length} 種單位 · {estate.yearBuilt}年 ·{" "}
                {Math.min(...estate.unitTypes.map((u) => u.saleableArea))}–
                {Math.max(...estate.unitTypes.map((u) => u.saleableArea))} 呎
              </div>
            </button>
          ))}
          {filteredEstates.length === 0 && (
            <p className="py-4 text-center text-sm text-stone-400">
              搵唔到符合條件嘅屋苑，請調整搜尋或篩選
            </p>
          )}
        </div>
      </div>

      {selectedEstate && (
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">
            選擇單位類型
          </label>
          <div className="grid gap-2">
            {selectedEstate.unitTypes.map((unit: UnitType) => (
              <button
                key={unit.id}
                onClick={() => onSelectUnitType(unit.id)}
                className={`rounded-lg border p-3 text-left transition-all ${
                  selectedUnitTypeId === unit.id
                    ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                    : "border-stone-200 bg-white hover:border-stone-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-stone-800">
                    {unit.name}
                  </span>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">
                    {unit.bedrooms === 0 ? "開放式" : `${unit.bedrooms}房`}
                  </span>
                </div>
                <div className="mt-1 text-xs text-stone-500">
                  實用 {unit.saleableArea} 呎 · 建築 {unit.grossArea} 呎 ·{" "}
                  {unit.rooms.length} 個空間
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
