"use client";

import { estates, getDistricts, getEstatesByDistrict } from "@/data/estates";
import { Estate, UnitType } from "@/types";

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
  const districts = getDistricts();
  const selectedEstate = estates.find((e) => e.id === selectedEstateId);

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">
          選擇地區
        </label>
        <div className="flex flex-wrap gap-2">
          {districts.map((district) => {
            const districtEstates = getEstatesByDistrict(district);
            const isActive = districtEstates.some(
              (e) => e.id === selectedEstateId
            );
            return (
              <span
                key={district}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  isActive
                    ? "bg-blue-100 text-blue-700"
                    : "bg-stone-100 text-stone-600"
                }`}
              >
                {district} ({districtEstates.length})
              </span>
            );
          })}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-stone-700">
          選擇屋苑
        </label>
        <div className="grid gap-2">
          {estates.map((estate: Estate) => (
            <button
              key={estate.id}
              onClick={() => onSelectEstate(estate.id)}
              className={`rounded-lg border p-3 text-left transition-all ${
                selectedEstateId === estate.id
                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                  : "border-stone-200 bg-white hover:border-stone-300"
              }`}
            >
              <div className="font-medium text-stone-800">{estate.name}</div>
              <div className="text-xs text-stone-500">
                {estate.district} · {estate.developer} · {estate.yearBuilt}年
              </div>
              <div className="mt-1 text-xs text-stone-400">
                {estate.unitTypes.length} 種單位類型
              </div>
            </button>
          ))}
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
                    {unit.bedrooms}房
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
