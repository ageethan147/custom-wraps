"use client";

import { useState } from "react";
import {
  Estate,
  UnitType,
  Region,
  HousingType,
  REGION_LABELS,
  HOUSING_TYPE_LABELS,
  SyncResult,
} from "@/types";

interface EstateSelectorProps {
  estates: Estate[];
  marketCount: number;
  isSyncing: boolean;
  lastSync: string | null;
  syncError: string | null;
  lastSyncResult: SyncResult | null;
  onSyncMarket: () => void;
  selectedEstateId: string | null;
  selectedUnitTypeId: string | null;
  onSelectEstate: (estateId: string) => void;
  onSelectUnitType: (unitTypeId: string) => void;
  filterEstates: (
    region?: Region,
    housingType?: HousingType,
    searchQuery?: string,
    marketOnly?: boolean
  ) => Estate[];
}

export default function EstateSelector({
  estates,
  marketCount,
  isSyncing,
  lastSync,
  syncError,
  lastSyncResult,
  onSyncMarket,
  selectedEstateId,
  selectedUnitTypeId,
  onSelectEstate,
  onSelectUnitType,
  filterEstates,
}: EstateSelectorProps) {
  const [region, setRegion] = useState<Region | "all">("all");
  const [housingType, setHousingType] = useState<HousingType | "all">("all");
  const [search, setSearch] = useState("");
  const [marketOnly, setMarketOnly] = useState(false);

  const filteredEstates = filterEstates(
    region === "all" ? undefined : region,
    housingType === "all" ? undefined : housingType,
    search || undefined,
    marketOnly
  );

  const selectedEstate =
    estates.find((e) => e.id === selectedEstateId) || null;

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

  const hkCount = estates.filter((e) => e.region === "hk-island").length;
  const klCount = estates.filter((e) => e.region === "kowloon").length;
  const ntCount = estates.filter((e) => e.region === "new-territories").length;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-violet-200 bg-gradient-to-r from-violet-50 to-purple-50 p-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-violet-800">
              <span>📡</span> 市場新樓盤自動同步
            </div>
            <p className="mt-0.5 text-xs text-violet-600">
              全港 <strong>{estates.length}</strong> 個屋苑 · 新樓盤{" "}
              <strong>{marketCount}</strong> · 港島 {hkCount} · 九龍 {klCount}{" "}
              · 新界 {ntCount}
            </p>
          </div>
          <button
            onClick={onSyncMarket}
            disabled={isSyncing}
            className="shrink-0 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-700 disabled:opacity-50"
          >
            {isSyncing ? "同步中..." : "同步新盤"}
          </button>
        </div>
        {lastSync && (
          <p className="text-[11px] text-violet-500">
            上次同步：
            {new Date(lastSync).toLocaleString("zh-HK", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
            {lastSyncResult && lastSyncResult.added > 0 && (
              <span className="ml-1 text-emerald-600 font-medium">
                · 新增 {lastSyncResult.added} 個
              </span>
            )}
          </p>
        )}
        {syncError && <p className="text-[11px] text-red-500">⚠ {syncError}</p>}
        {lastSyncResult && lastSyncResult.newEstates.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {lastSyncResult.newEstates.map((e) => (
              <span
                key={e.id}
                className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] text-violet-700"
              >
                🆕 {e.name}
              </span>
            ))}
          </div>
        )}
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

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setMarketOnly(!marketOnly)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
            marketOnly
              ? "bg-violet-600 text-white"
              : "bg-stone-100 text-stone-600 hover:bg-stone-200"
          }`}
        >
          🆕 新樓盤 ({marketCount})
        </button>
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
        <div className="grid gap-2 max-h-[280px] overflow-y-auto pr-1">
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
                <span className="font-medium text-stone-800 truncate flex items-center gap-1">
                  {estate.source === "market" && (
                    <span className="text-[10px] bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full shrink-0">
                      新盤
                    </span>
                  )}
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
              搵唔到符合條件嘅屋苑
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
          {selectedEstate.source === "market" && selectedEstate.sourceTitle && (
            <p className="mt-2 text-[11px] text-violet-500 leading-relaxed">
              📰 來源：{selectedEstate.sourceTitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
