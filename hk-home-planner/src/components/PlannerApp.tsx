"use client";

import Link from "next/link";
import { useState } from "react";
import EstateSelector from "@/components/EstateSelector";
import FloorPlanCanvas from "@/components/FloorPlanCanvas";
import FurniturePanel from "@/components/FurniturePanel";
import DesignGuide from "@/components/DesignGuide";
import { getUnitType } from "@/data/estates";
import { furnitureCatalog, getFurnitureById } from "@/data/furniture";
import { PlacedFurniture } from "@/types";
import { generateId } from "@/lib/utils";

type Tab = "estate" | "plan" | "furniture" | "guide";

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
  const [guideStep, setGuideStep] = useState(1);

  const unitType =
    estateId && unitTypeId ? getUnitType(estateId, unitTypeId) : null;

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
    { id: "furniture", label: "家具", icon: "🪑" },
    { id: "guide", label: "設計指南", icon: "📖" },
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
                {unitType.name}
              </div>
              <div className="text-xs text-stone-400">
                實用 {unitType.saleableArea} 呎 · {placedFurniture.length}{" "}
                件家具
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
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all whitespace-nowrap ${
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
              {activeTab === "guide" && (
                <DesignGuide
                  currentStep={guideStep}
                  onStepChange={setGuideStep}
                />
              )}
              {activeTab === "plan" && unitType && (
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
              {activeTab === "plan" && !unitType && (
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
                <FloorPlanCanvas
                  rooms={unitType.rooms}
                  openings={unitType.openings}
                  placedFurniture={placedFurniture}
                  furnitureCatalog={furnitureCatalog}
                  selectedRoomId={selectedRoomId}
                  selectedFurnitureId={selectedFurnitureId}
                  onSelectRoom={setSelectedRoomId}
                  onSelectFurniture={setSelectedFurnitureId}
                  onMoveFurniture={handleMoveFurniture}
                  onRotateFurniture={handleRotateFurniture}
                  onDeleteFurniture={handleDeleteFurniture}
                />
              ) : (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center text-stone-400">
                  <div className="text-6xl mb-4">📐</div>
                  <h3 className="text-lg font-medium text-stone-600">
                    平面規劃圖
                  </h3>
                  <p className="mt-2 text-sm text-center max-w-md">
                    選擇你嘅屋苑同單位後，就會顯示按實際尺寸繪製嘅平面圖。
                    你可以喺上面擺放家具，規劃你理想嘅家居設計。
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
