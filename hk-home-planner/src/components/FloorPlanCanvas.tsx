"use client";

import { useState, useRef, useCallback, useMemo } from "react";
import { Room, PlacedFurniture, WallOpening, FurnitureItem, DesignStyle } from "@/types";
import {
  mmToPx,
  SCALE,
  getRotatedDimensions,
  checkFurniturePlacement,
  getFloorPlanBounds,
  formatDimension,
  sqFtFromMm,
} from "@/lib/utils";
import { applyStyleToRooms } from "@/data/styles";

interface FloorPlanCanvasProps {
  rooms: Room[];
  openings: WallOpening[];
  placedFurniture: PlacedFurniture[];
  furnitureCatalog: FurnitureItem[];
  selectedRoomId: string | null;
  selectedFurnitureId: string | null;
  style?: DesignStyle;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  onSelectRoom: (roomId: string) => void;
  onSelectFurniture: (id: string | null) => void;
  onMoveFurniture: (id: string, x: number, y: number) => void;
  onRotateFurniture: (id: string) => void;
  onDeleteFurniture: (id: string) => void;
}

export default function FloorPlanCanvas({
  rooms,
  openings,
  placedFurniture,
  furnitureCatalog,
  selectedRoomId,
  selectedFurnitureId,
  style,
  svgRef: externalSvgRef,
  onSelectRoom,
  onSelectFurniture,
  onMoveFurniture,
  onRotateFurniture,
  onDeleteFurniture,
}: FloorPlanCanvasProps) {
  const internalSvgRef = useRef<SVGSVGElement>(null);
  const svgRef = externalSvgRef || internalSvgRef;
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const styledRooms = useMemo(
    () => (style ? applyStyleToRooms(rooms, style) : rooms),
    [rooms, style]
  );

  const bounds = getFloorPlanBounds(styledRooms);
  const svgWidth = mmToPx(bounds.width) + 40;
  const svgHeight = mmToPx(bounds.height) + 40;
  const offset = 20;

  const getFurnitureItem = (id: string) =>
    furnitureCatalog.find((f) => f.id === id);

  const getRoomForFurniture = (roomId: string) =>
    styledRooms.find((r) => r.id === roomId);

  const handleMouseDown = (
    e: React.MouseEvent,
    placedId: string,
    placed: PlacedFurniture
  ) => {
    e.stopPropagation();
    onSelectFurniture(placedId);

    const svg = svgRef.current;
    if (!svg) return;

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgPt = pt.matrixTransform(svg.getScreenCTM()?.inverse());

    setDragging(placedId);
    setDragOffset({
      x: svgPt.x / SCALE - offset / SCALE - placed.x,
      y: svgPt.y / SCALE - offset / SCALE - placed.y,
    });
  };

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!dragging) return;

      const svg = svgRef.current;
      if (!svg) return;

      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const svgPt = pt.matrixTransform(svg.getScreenCTM()?.inverse());

      const newX = Math.round(svgPt.x / SCALE - offset / SCALE - dragOffset.x);
      const newY = Math.round(svgPt.y / SCALE - offset / SCALE - dragOffset.y);

      onMoveFurniture(dragging, newX, newY);
    },
    [dragging, dragOffset, onMoveFurniture, svgRef]
  );

  const handleMouseUp = () => {
    setDragging(null);
  };

  return (
    <div className="relative overflow-auto rounded-xl border border-stone-200 bg-stone-50 p-4">
      <svg
        ref={svgRef}
        width={svgWidth}
        height={svgHeight}
        className="mx-auto"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={() => onSelectFurniture(null)}
      >
        {styledRooms.map((room) => (
          <g key={room.id}>
            <rect
              x={mmToPx(room.x) + offset}
              y={mmToPx(room.y) + offset}
              width={mmToPx(room.width)}
              height={mmToPx(room.height)}
              fill={room.color}
              stroke={selectedRoomId === room.id ? "#2563eb" : "#94a3b8"}
              strokeWidth={selectedRoomId === room.id ? 3 : 1}
              className="cursor-pointer transition-all"
              onClick={(e) => {
                e.stopPropagation();
                onSelectRoom(room.id);
              }}
            />
            <text
              x={mmToPx(room.x + room.width / 2) + offset}
              y={mmToPx(room.y + room.height / 2) + offset}
              textAnchor="middle"
              dominantBaseline="middle"
              className="pointer-events-none select-none text-xs font-medium fill-stone-600"
              style={{ fontSize: "11px" }}
            >
              {room.name}
            </text>
            <text
              x={mmToPx(room.x + room.width / 2) + offset}
              y={mmToPx(room.y + room.height / 2) + offset + 14}
              textAnchor="middle"
              dominantBaseline="middle"
              className="pointer-events-none select-none fill-stone-400"
              style={{ fontSize: "9px" }}
            >
              {formatDimension(room.width)} × {formatDimension(room.height)} (
              {sqFtFromMm(room.width, room.height)}呎)
            </text>
          </g>
        ))}

        {openings.map((opening) => {
          const room = styledRooms.find((r) => r.id === opening.roomId);
          if (!room) return null;

          const isWindow = opening.type === "window";
          return (
            <rect
              key={opening.id}
              x={mmToPx(room.x + opening.x) + offset}
              y={mmToPx(room.y + opening.y) + offset}
              width={mmToPx(opening.width)}
              height={isWindow ? 8 : 12}
              fill={isWindow ? "#87CEEB" : "#8B4513"}
              stroke={isWindow ? "#4682B4" : "#654321"}
              strokeWidth={1}
              rx={2}
            />
          );
        })}

        {placedFurniture.map((placed) => {
          const furniture = getFurnitureItem(placed.furnitureId);
          const room = getRoomForFurniture(placed.roomId);
          if (!furniture || !room) return null;

          const dims = getRotatedDimensions(
            furniture.width,
            furniture.height,
            placed.rotation
          );
          const validation = checkFurniturePlacement(placed, furniture, room);
          const isSelected = selectedFurnitureId === placed.id;
          const fillColor = style?.furnitureTint || furniture.color;

          return (
            <g
              key={placed.id}
              transform={`translate(${mmToPx(placed.x) + offset}, ${mmToPx(placed.y) + offset})`}
              className="cursor-move"
              onMouseDown={(e) => handleMouseDown(e, placed.id, placed)}
            >
              <rect
                width={mmToPx(dims.width)}
                height={mmToPx(dims.height)}
                fill={fillColor}
                fillOpacity={0.85}
                stroke={
                  !validation.valid
                    ? "#ef4444"
                    : isSelected
                      ? "#2563eb"
                      : "#57534e"
                }
                strokeWidth={isSelected ? 2.5 : 1}
                rx={4}
              />
              <text
                x={mmToPx(dims.width) / 2}
                y={mmToPx(dims.height) / 2 - 6}
                textAnchor="middle"
                dominantBaseline="middle"
                className="pointer-events-none select-none"
                style={{ fontSize: "16px" }}
              >
                {furniture.icon}
              </text>
              <text
                x={mmToPx(dims.width) / 2}
                y={mmToPx(dims.height) / 2 + 12}
                textAnchor="middle"
                dominantBaseline="middle"
                className="pointer-events-none select-none fill-white"
                style={{ fontSize: "8px", fontWeight: 600 }}
              >
                {furniture.name}
              </text>
            </g>
          );
        })}
      </svg>

      {selectedFurnitureId && (
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            onClick={() => onRotateFurniture(selectedFurnitureId)}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm text-white shadow hover:bg-blue-700"
          >
            ↻ 旋轉
          </button>
          <button
            onClick={() => onDeleteFurniture(selectedFurnitureId)}
            className="rounded-lg bg-red-500 px-3 py-1.5 text-sm text-white shadow hover:bg-red-600"
          >
            ✕ 移除
          </button>
        </div>
      )}
    </div>
  );
}
