"use client";

import {
  furnitureCatalog,
  categoryLabels,
  getFurnitureByCategory,
} from "@/data/furniture";
import { FurnitureItem } from "@/types";

interface FurniturePanelProps {
  selectedRoomId: string | null;
  onAddFurniture: (furnitureId: string) => void;
}

export default function FurniturePanel({
  selectedRoomId,
  onAddFurniture,
}: FurniturePanelProps) {
  const categories = [...new Set(furnitureCatalog.map((f) => f.category))];

  return (
    <div className="space-y-4">
      {!selectedRoomId ? (
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800">
          💡 請先喺平面圖上點選一個房間，再添加家具
        </div>
      ) : (
        <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-800">
          ✅ 已選擇房間，點擊下方家具即可添加
        </div>
      )}

      {categories.map((category) => {
        const items = getFurnitureByCategory(category);
        return (
          <div key={category}>
            <h3 className="mb-2 text-sm font-semibold text-stone-700">
              {categoryLabels[category] || category}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {items.map((item: FurnitureItem) => (
                <button
                  key={item.id}
                  onClick={() => onAddFurniture(item.id)}
                  disabled={!selectedRoomId}
                  className={`rounded-lg border p-2 text-left transition-all ${
                    selectedRoomId
                      ? "border-stone-200 bg-white hover:border-blue-300 hover:bg-blue-50 cursor-pointer"
                      : "border-stone-100 bg-stone-50 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <div className="text-xs font-medium text-stone-800">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-stone-400">
                        {(item.width / 10).toFixed(0)}×
                        {(item.height / 10).toFixed(0)}cm
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
