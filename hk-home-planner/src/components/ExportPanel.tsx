"use client";

import { useState } from "react";
import {
  ExportData,
  exportDesignJSON,
  exportDesignBrief,
  exportFloorPlanPNG,
  exportFloorPlanSVG,
  shareDesign,
} from "@/lib/export";

interface ExportPanelProps {
  exportData: ExportData | null;
  svgRef: React.RefObject<SVGSVGElement | null>;
}

export default function ExportPanel({ exportData, svgRef }: ExportPanelProps) {
  const [notes, setNotes] = useState("");
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  if (!exportData) {
    return (
      <div className="py-8 text-center text-stone-400">
        <div className="text-4xl mb-2">📤</div>
        <p className="text-sm">請先選擇屋苑同單位，完成設計後即可匯出</p>
      </div>
    );
  }

  const dataWithNotes = {
    ...exportData,
    project: { ...exportData.project, notes },
  };

  const baseName = `${exportData.estate.name}-${exportData.unitType.name}`;

  const handleShare = async () => {
    const ok = await shareDesign(dataWithNotes);
    setShareStatus(ok ? "已複製/分享成功！" : "分享失敗，請手動下載");
    setTimeout(() => setShareStatus(null), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 p-4 border border-green-100">
        <h3 className="font-semibold text-stone-800">設計方案摘要</h3>
        <div className="mt-2 space-y-1 text-sm text-stone-600">
          <p>
            🏢 {exportData.estate.name} · {exportData.unitType.name}
          </p>
          <p>🎨 風格：{exportData.style.name}</p>
          <p>🪑 家具：{exportData.project.placedFurniture.length} 件</p>
          <p>📐 實用面積：{exportData.unitType.saleableArea} 呎</p>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-stone-700">
          備註（俾設計公司參考）
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="例如：希望客廳有充足收納、偏好木質家具、預算 30 萬..."
          className="w-full rounded-lg border border-stone-200 p-3 text-sm text-stone-700 placeholder:text-stone-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-stone-700">下載方案</h3>

        <button
          onClick={() => exportDesignBrief(dataWithNotes)}
          className="flex w-full items-center gap-3 rounded-lg border border-stone-200 bg-white p-3 text-left hover:border-blue-300 hover:bg-blue-50 transition-all"
        >
          <span className="text-2xl">📄</span>
          <div>
            <div className="text-sm font-medium text-stone-800">
              設計方案文件 (.txt)
            </div>
            <div className="text-xs text-stone-400">
              完整方案描述，可直接 Email 俾設計公司
            </div>
          </div>
        </button>

        <button
          onClick={() => exportDesignJSON(dataWithNotes)}
          className="flex w-full items-center gap-3 rounded-lg border border-stone-200 bg-white p-3 text-left hover:border-blue-300 hover:bg-blue-50 transition-all"
        >
          <span className="text-2xl">💾</span>
          <div>
            <div className="text-sm font-medium text-stone-800">
              設計數據 (.json)
            </div>
            <div className="text-xs text-stone-400">
              結構化數據，方便設計師導入軟件
            </div>
          </div>
        </button>

        <button
          onClick={() => {
            if (svgRef.current) {
              exportFloorPlanPNG(
                svgRef.current,
                `居設計平面圖-${baseName}.png`
              );
            }
          }}
          className="flex w-full items-center gap-3 rounded-lg border border-stone-200 bg-white p-3 text-left hover:border-blue-300 hover:bg-blue-50 transition-all"
        >
          <span className="text-2xl">🖼️</span>
          <div>
            <div className="text-sm font-medium text-stone-800">
              平面圖 (.png)
            </div>
            <div className="text-xs text-stone-400">
              高清平面圖，方便打印同分享
            </div>
          </div>
        </button>

        <button
          onClick={() => {
            if (svgRef.current) {
              exportFloorPlanSVG(
                svgRef.current,
                `居設計平面圖-${baseName}.svg`
              );
            }
          }}
          className="flex w-full items-center gap-3 rounded-lg border border-stone-200 bg-white p-3 text-left hover:border-blue-300 hover:bg-blue-50 transition-all"
        >
          <span className="text-2xl">📐</span>
          <div>
            <div className="text-sm font-medium text-stone-800">
              平面圖 (.svg)
            </div>
            <div className="text-xs text-stone-400">
              矢量格式，可無限放大
            </div>
          </div>
        </button>
      </div>

      <button
        onClick={handleShare}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-all"
      >
        📤 分享方案
      </button>

      {shareStatus && (
        <p className="text-center text-sm text-green-600">{shareStatus}</p>
      )}

      <p className="text-[11px] text-stone-400 text-center">
        匯出嘅方案可以直接 WhatsApp / Email 俾裝修公司或設計師參考
      </p>
    </div>
  );
}
