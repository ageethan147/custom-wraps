"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState, useRef, useMemo } from "react";
import EstateSelector from "@/components/EstateSelector";
import FloorPlanCanvas from "@/components/FloorPlanCanvas";
import FurniturePanel from "@/components/FurniturePanel";
import DesignGuide from "@/components/DesignGuide";
import StyleSelector from "@/components/StyleSelector";
import ExportPanel from "@/components/ExportPanel";
import { estates as initialEstates, getEstateStats } from "@/data/estates";
import { furnitureCatalog, getFurnitureById } from "@/data/furniture";
import { getStyleById } from "@/data/styles";
import { useEstates } from "@/hooks/useEstates";
import { PlacedFurniture, StyleId } from "@/types";
import { generateId } from "@/lib/utils";

const Scene3D = dynamic(() => import("@/components/Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[500px] items-center justify-center rounded-xl bg-stone-100">
      <p className="text-sm text-stone-500">載入 3D 場景中...</p>
    </div>
  ),
});

type Tab =
  | "estate"
  | "plan"
  | "3d"
  | "furniture"
  | "style"
  | "export"
  | "guide";

export default function PlannerApp() {
  const [activeTab, setActiveTab] = useState<Tab>("estate");
  const [estateId, setEstateId] = useState<string | null>(null);
  const [unitTypeId, setUnitTypeId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [selectedFurnitureId, setSelectedFurnitureId] = useState<string | null>(
    null
  );
  const [placedFurniture, setPlacedFurniture] = useState<PlacedFurniture[]>(
    []
  );
  const [styleId, setStyleId] = useState<StyleId>("modern");
  const [guideStep, setGuideStep] = useState(1);
  const svgRef = useRef<SVGSVGElement>(null);
  const estateStats = getEstateStats();
  const {
    estates,
    marketCount,
    isSyncing,
    lastSync,
    syncError,
    lastSyncResult,
    syncMarket,
    filterEstates,
    getEstateById,
    getUnitType,
  } = useEstates(initialEstates);

  const estate = estateId ? getEstateById(estateId) : null;
  const unitType =
    estateId && unitTypeId ? getUnitType(estateId, unitTypeId) : null;
  const style = getStyleById(styleId);

  const exportData = useMemo(() => {
    if (!estate || !unitType || !estateId || !unitTypeId) return null;
    return {
      project: {
        estateId,
        unitTypeId,
        placedFurniture,
        styleId,
        createdAt: new Date().toISOString(),
      },
      estate,
      unitType,
      style,
    };
  }, [estate, unitType, estateId, unitTypeId, placedFurniture, styleId, style]);

  const handleSelectEstate = (id: string) => {
    setEstateId(id);
    setUnitTypeId(null);
    setPlacedFurniture([]);
    setSelectedRoomId(null);
  };

  const handleSelectUnitType = (id: string) => {
    setUnitTypeId(id);
    setPlacedFurniture([]);
    setSelectedRoomId(null);
    setActiveTab("plan");
    setGuideStep(2);
  };

  const handleAddFurniture = (furnitureId: string) => {
    if (!selectedRoomId || !unitType) return;

    const furniture = getFurnitureById(furnitureId);
    const room = unitType.rooms.find((r) => r.id === selectedRoomId);
    if (!furniture || !room) return;

    const newItem: PlacedFurniture = {
      id: generateId(),
      furnitureId,
      roomId: selectedRoomId,
      x: room.x + 200,
      y: room.y + 200,
      rotation: 0,
    };

    setPlacedFurniture((prev) => [...prev, newItem]);
    setSelectedFurnitureId(newItem.id);
  };

  const handleMoveFurniture = (id: string, x: number, y: number) => {
    setPlacedFurniture((prev) =>
      prev.map((p) => (p.id === id ? { ...p, x, y } : p))
    );
  };

  const handleRotateFurniture = (id: string) => {
    setPlacedFurniture((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const rotations: (0 | 90 | 180 | 270)[] = [0, 90, 180, 270];
        const currentIdx = rotations.indexOf(p.rotation);
        return {
          ...p,
          rotation: rotations[(currentIdx + 1) % 4],
        };
      })
    );
  };

  const handleDeleteFurniture = (id: string) => {
    setPlacedFurniture((prev) => prev.filter((p) => p.id !== id));
    setSelectedFurnitureId(null);
  };

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "estate", label: "揀屋苑", icon: "🏢" },
    { id: "plan", label: "平面圖", icon: "📐" },
    { id: "3d", label: "3D", icon: "🎲" },
    { id: "furniture", label: "家具", icon: "🪑" },
    { id: "style", label: "風格", icon: "🎨" },
    { id: "export", label: "匯出", icon: "📤" },
    { id: "guide", label: "指南", icon: "📖" },
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🏠</span>
            <div>
              <div className="text-lg font-bold text-stone-800">居設計</div>
              <div className="text-[10px] text-stone-400">
                HK Home Planner
              </div>
            </div>
          </Link>
          {unitType && (
            <div className="hidden sm:block text-right">
              <div className="text-sm font-medium text-stone-700">
                {estate?.name} · {unitType.name}
              </div>
              <div className="text-xs text-stone-400">
                {style.name} · {placedFurniture.length} 件家具
              </div>
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-4">
        <div className="mb-4 flex gap-1 overflow-x-auto rounded-xl bg-white p-1 shadow-sm border border-stone-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-xs sm:text-sm font-medium transition-all whitespace-nowrap min-w-[60px] ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-stone-600 hover:bg-stone-50"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="rounded-xl bg-white p-4 shadow-sm border border-stone-200">
              {activeTab === "estate" && (
                <EstateSelector
                  estates={estates}
                  marketCount={marketCount}
                  isSyncing={isSyncing}
                  lastSync={lastSync}
                  syncError={syncError}
                  lastSyncResult={lastSyncResult}
                  onSyncMarket={syncMarket}
                  filterEstates={filterEstates}
                  selectedEstateId={estateId}
                  selectedUnitTypeId={unitTypeId}
                  onSelectEstate={handleSelectEstate}
                  onSelectUnitType={handleSelectUnitType}
                />
              )}
              {activeTab === "furniture" && (
                <FurniturePanel
                  selectedRoomId={selectedRoomId}
                  onAddFurniture={handleAddFurniture}
                />
              )}
              {activeTab === "style" && (
                <StyleSelector
                  selectedStyleId={styleId}
                  onSelectStyle={setStyleId}
                />
              )}
              {activeTab === "export" && (
                <ExportPanel exportData={exportData} svgRef={svgRef} />
              )}
              {activeTab === "guide" && (
                <DesignGuide
                  currentStep={guideStep}
                  onStepChange={setGuideStep}
                />
              )}
              {(activeTab === "plan" || activeTab === "3d") && unitType && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-stone-800">房間列表</h3>
                  {unitType.rooms.map((room) => (
                    <button
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`w-full rounded-lg border p-3 text-left transition-all ${
                        selectedRoomId === room.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-stone-200 hover:border-stone-300"
                      }`}
                    >
                      <div className="font-medium text-sm text-stone-800">
                        {room.name}
                      </div>
                      <div className="text-xs text-stone-400">
                        {(room.width / 1000).toFixed(1)}m ×{" "}
                        {(room.height / 1000).toFixed(1)}m
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {(activeTab === "plan" || activeTab === "3d") && !unitType && (
                <div className="py-8 text-center text-stone-400">
                  <div className="text-4xl mb-2">🏢</div>
                  <p className="text-sm">請先選擇屋苑同單位類型</p>
                  <button
                    onClick={() => setActiveTab("estate")}
                    className="mt-3 text-sm text-blue-600 hover:underline"
                  >
                    前往選擇 →
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-xl bg-white p-4 shadow-sm border border-stone-200 min-h-[500px]">
              {unitType ? (
                <>
                  <div className={activeTab === "3d" ? "hidden" : ""}>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-semibold text-stone-800">
                        2D 平面圖
                      </h3>
                      <span className="text-xs text-stone-400">
                        風格：{style.name}
                      </span>
                    </div>
                    <FloorPlanCanvas
                      rooms={unitType.rooms}
                      openings={unitType.openings}
                      placedFurniture={placedFurniture}
                      furnitureCatalog={furnitureCatalog}
                      selectedRoomId={selectedRoomId}
                      selectedFurnitureId={selectedFurnitureId}
                      style={style}
                      svgRef={svgRef}
                      onSelectRoom={setSelectedRoomId}
                      onSelectFurniture={setSelectedFurnitureId}
                      onMoveFurniture={handleMoveFurniture}
                      onRotateFurniture={handleRotateFurniture}
                      onDeleteFurniture={handleDeleteFurniture}
                    />
                  </div>
                  {activeTab === "3d" && (
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="font-semibold text-stone-800">
                          3D 效果預覽
                        </h3>
                        <span className="text-xs text-stone-400">
                          風格：{style.name}
                        </span>
                      </div>
                      <Scene3D
                        rooms={unitType.rooms}
                        placedFurniture={placedFurniture}
                        furnitureCatalog={furnitureCatalog}
                        style={style}
                      />
                    </div>
                  )}
                </>
              ) : (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center text-stone-400">
                  <div className="text-6xl mb-4">📐</div>
                  <h3 className="text-lg font-medium text-stone-600">
                    開始規劃你嘅理想家居
                  </h3>
                  <p className="mt-2 text-sm text-center max-w-md">
                    全港 {estateStats.total}+ 屋苑 · 新樓盤 {estateStats.marketLaunches} ·
                    自動同步市場消息
                  </p>
                  <button
                    onClick={() => setActiveTab("estate")}
                    className="mt-4 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    開始選擇屋苑
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
