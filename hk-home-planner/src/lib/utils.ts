import { PlacedFurniture, Room, FurnitureItem } from "@/types";

export const SCALE = 0.08; // 1mm = 0.08px for display

export function mmToPx(mm: number): number {
  return mm * SCALE;
}

export function getRotatedDimensions(
  width: number,
  height: number,
  rotation: 0 | 90 | 180 | 270
): { width: number; height: number } {
  if (rotation === 90 || rotation === 270) {
    return { width: height, height: width };
  }
  return { width, height };
}

export function isInsideRoom(
  x: number,
  y: number,
  width: number,
  height: number,
  room: Room
): boolean {
  return (
    x >= room.x &&
    y >= room.y &&
    x + width <= room.x + room.width &&
    y + height <= room.y + room.height
  );
}

export function checkFurniturePlacement(
  placed: PlacedFurniture,
  furniture: FurnitureItem,
  room: Room
): { valid: boolean; message?: string } {
  const dims = getRotatedDimensions(
    furniture.width,
    furniture.height,
    placed.rotation
  );

  if (!isInsideRoom(placed.x, placed.y, dims.width, dims.height, room)) {
    return { valid: false, message: "家具超出房間範圍" };
  }

  const clearance = 700;
  const roomArea = room.width * room.height;
  const furnitureArea = dims.width * dims.height;
  const usageRatio = furnitureArea / roomArea;

  if (usageRatio > 0.6) {
    return { valid: false, message: "房間空間不足，家具太大" };
  }

  if (dims.width > room.width - clearance || dims.height > room.height - clearance) {
    return { valid: false, message: "家具尺寸同房間唔配合" };
  }

  return { valid: true };
}

export function getFloorPlanBounds(rooms: Room[]) {
  const maxX = Math.max(...rooms.map((r) => r.x + r.width));
  const maxY = Math.max(...rooms.map((r) => r.y + r.height));
  return { width: maxX, height: maxY };
}

export function formatDimension(mm: number): string {
  if (mm >= 1000) {
    return `${(mm / 1000).toFixed(1)}m`;
  }
  return `${mm}mm`;
}

export function sqFtFromMm(width: number, height: number): number {
  const sqM = (width / 1000) * (height / 1000);
  return Math.round(sqM * 10.764);
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
