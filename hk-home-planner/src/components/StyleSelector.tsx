"use client";

import { designStyles } from "@/data/styles";
import { StyleId } from "@/types";

interface StyleSelectorProps {
  selectedStyleId: StyleId;
  onSelectStyle: (styleId: StyleId) => void;
}

export default function StyleSelector({
  selectedStyleId,
  onSelectStyle,
}: StyleSelectorProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-stone-600">
        揀選你鍾意嘅設計風格，平面圖同 3D 預覽會即時更新。
      </p>
      <div className="grid grid-cols-2 gap-2">
        {designStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => onSelectStyle(style.id)}
            className={`rounded-xl border p-3 text-left transition-all ${
              selectedStyleId === style.id
                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                : "border-stone-200 bg-white hover:border-stone-300"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{style.icon}</span>
              <span className="font-medium text-sm text-stone-800">
                {style.name}
              </span>
            </div>
            <p className="text-[11px] text-stone-500 leading-snug">
              {style.description}
            </p>
            <div className="mt-2 flex gap-1">
              <div
                className="h-4 w-4 rounded-full border border-stone-200"
                style={{ backgroundColor: style.wallColor }}
                title="牆身"
              />
              <div
                className="h-4 w-4 rounded-full border border-stone-200"
                style={{ backgroundColor: style.floorColor }}
                title="地板"
              />
              <div
                className="h-4 w-4 rounded-full border border-stone-200"
                style={{ backgroundColor: style.accentColor }}
                title="點綴"
              />
              <div
                className="h-4 w-4 rounded-full border border-stone-200"
                style={{ backgroundColor: style.furnitureTint }}
                title="家具"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
