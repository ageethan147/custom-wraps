import { Room, UnitType, WallOpening } from "@/types";

const ROOM_COLORS = {
  living: "#E8F4FD",
  dining: "#FFF3E0",
  master: "#F3E5F5",
  bedroom: "#E8F5E9",
  kitchen: "#FFFDE7",
  bathroom: "#E0F7FA",
};

function room(
  id: string,
  name: string,
  nameEn: string,
  x: number,
  y: number,
  width: number,
  height: number,
  type: keyof typeof ROOM_COLORS = "living"
): Room {
  return { id, name, nameEn, x, y, width, height, color: ROOM_COLORS[type] };
}

function openingsFor(rooms: Room[]): WallOpening[] {
  const living = rooms.find((r) => r.id === "living" || r.id.startsWith("living"));
  const master = rooms.find((r) => r.id === "master" || r.id === "bedroom");
  const result: WallOpening[] = [];

  if (living) {
    result.push({
      id: "door-living",
      roomId: living.id,
      x: living.width / 2 - 450,
      y: 0,
      width: 900,
      type: "door",
    });
    result.push({
      id: "win-living",
      roomId: living.id,
      x: living.width * 0.25,
      y: 0,
      width: Math.min(1600, living.width * 0.4),
      type: "window",
    });
  }
  if (master) {
    result.push({
      id: "win-master",
      roomId: master.id,
      x: master.width * 0.3,
      y: 0,
      width: Math.min(1400, master.width * 0.5),
      type: "window",
    });
  }
  return result;
}

export function createStudioUnit(
  id: string,
  name: string,
  saleableArea: number,
  grossArea: number
): UnitType {
  const scale = Math.max(0.65, saleableArea / 280);
  const rooms: Room[] = [
    room("living", "開放式", "Studio", 0, 0, 3600 * scale, 3200 * scale, "living"),
    room("kitchen", "開放式廚房", "Open Kitchen", 3600 * scale, 0, 1200 * scale, 1400 * scale, "kitchen"),
    room("bathroom", "浴室", "Bathroom", 3600 * scale, 1400 * scale, 1200 * scale, 1200 * scale, "bathroom"),
  ];
  return { id, name, bedrooms: 0, saleableArea, grossArea, rooms, openings: openingsFor(rooms) };
}

export function create1BedUnit(
  id: string,
  name: string,
  saleableArea: number,
  grossArea: number
): UnitType {
  const rooms: Room[] = [
    room("living", "開放式客飯廳", "Open Plan Living", 0, 0, 4200, 3600, "living"),
    room("bedroom", "睡房", "Bedroom", 0, 3600, 3000, 2600, "master"),
    room("kitchen", "廚房", "Kitchen", 4200, 0, 1600, 2000, "kitchen"),
    room("bathroom", "浴室", "Bathroom", 4200, 2000, 1600, 1600, "bathroom"),
  ];
  return { id, name, bedrooms: 1, saleableArea, grossArea, rooms, openings: openingsFor(rooms) };
}

export function create2BedUnit(
  id: string,
  name: string,
  saleableArea: number,
  grossArea: number,
  compact = false
): UnitType {
  const scale = compact ? 0.85 : 1;
  const rooms: Room[] = [
    room("living", "客廳", "Living Room", 0, 0, 3000 * scale, 3200 * scale, "living"),
    room("dining", "飯廳", "Dining", 3000 * scale, 0, 2000 * scale, 1800 * scale, "dining"),
    room("master", "主人房", "Master Bedroom", 0, 3200 * scale, 2600 * scale, 2800 * scale, "master"),
    room("bedroom2", "睡房2", "Bedroom 2", 2600 * scale, 3200 * scale, 2400 * scale, 2400 * scale, "bedroom"),
    room("kitchen", "廚房", "Kitchen", 5000 * scale, 0, 1800 * scale, 2000 * scale, "kitchen"),
    room("bathroom", "浴室", "Bathroom", 5000 * scale, 2000 * scale, 1800 * scale, 1800 * scale, "bathroom"),
  ];
  return { id, name, bedrooms: 2, saleableArea, grossArea, rooms, openings: openingsFor(rooms) };
}

export function create3BedUnit(
  id: string,
  name: string,
  saleableArea: number,
  grossArea: number
): UnitType {
  const rooms: Room[] = [
    room("living", "客廳", "Living Room", 0, 0, 3600, 3800, "living"),
    room("dining", "飯廳", "Dining", 3600, 0, 2400, 2200, "dining"),
    room("master", "主人房", "Master Bedroom", 0, 3800, 3000, 3200, "master"),
    room("bedroom2", "睡房2", "Bedroom 2", 3000, 3800, 2800, 2800, "bedroom"),
    room("bedroom3", "睡房3", "Bedroom 3", 5800, 3800, 2200, 2400, "bedroom"),
    room("kitchen", "廚房", "Kitchen", 6000, 0, 2000, 2400, "kitchen"),
    room("bathroom", "浴室", "Bathroom", 6000, 2400, 2000, 1600, "bathroom"),
  ];
  return { id, name, bedrooms: 3, saleableArea, grossArea, rooms, openings: openingsFor(rooms) };
}

export function create4BedUnit(
  id: string,
  name: string,
  saleableArea: number,
  grossArea: number
): UnitType {
  const scale = Math.max(1, saleableArea / 1100);
  const rooms: Room[] = [
    room("living", "客廳", "Living Room", 0, 0, 4200 * scale, 4400 * scale, "living"),
    room("dining", "飯廳", "Dining", 4200 * scale, 0, 2800 * scale, 2600 * scale, "dining"),
    room("master", "主人房", "Master Bedroom", 0, 4400 * scale, 3400 * scale, 3600 * scale, "master"),
    room("bedroom2", "睡房2", "Bedroom 2", 3400 * scale, 4400 * scale, 3000 * scale, 3000 * scale, "bedroom"),
    room("bedroom3", "睡房3", "Bedroom 3", 6400 * scale, 4400 * scale, 2600 * scale, 2800 * scale, "bedroom"),
    room("bedroom4", "睡房4", "Bedroom 4", 6400 * scale, 7200 * scale, 2400 * scale, 2600 * scale, "bedroom"),
    room("kitchen", "廚房", "Kitchen", 7000 * scale, 0, 2200 * scale, 2600 * scale, "kitchen"),
    room("bathroom", "浴室", "Bathroom", 7000 * scale, 2600 * scale, 2200 * scale, 1800 * scale, "bathroom"),
  ];
  return { id, name, bedrooms: 4, saleableArea, grossArea, rooms, openings: openingsFor(rooms) };
}

export function createVillageHouseUnit(
  id: string,
  name: string,
  saleableArea: number,
  grossArea: number
): UnitType {
  const rooms: Room[] = [
    room("living", "客廳", "Living Room", 0, 0, 5000, 4500, "living"),
    room("dining", "飯廳", "Dining", 5000, 0, 3000, 2800, "dining"),
    room("master", "主人房", "Master Bedroom", 0, 4500, 3600, 3400, "master"),
    room("bedroom2", "睡房2", "Bedroom 2", 3600, 4500, 3000, 3000, "bedroom"),
    room("bedroom3", "睡房3", "Bedroom 3", 6600, 4500, 2800, 2800, "bedroom"),
    room("kitchen", "廚房", "Kitchen", 8000, 0, 2400, 2800, "kitchen"),
    room("bathroom", "浴室", "Bathroom", 8000, 2800, 2400, 2000, "bathroom"),
    room("terrace", "露台", "Terrace", 0, 7900, 5000, 2000, "living"),
  ];
  return { id, name, bedrooms: 3, saleableArea, grossArea, rooms, openings: openingsFor(rooms) };
}

export function createPublicHousingUnit(
  id: string,
  name: string,
  bedrooms: number,
  saleableArea: number,
  grossArea: number
): UnitType {
  if (bedrooms === 1) {
    const rooms: Room[] = [
      room("living", "客飯廳", "Living/Dining", 0, 0, 3600, 3200, "living"),
      room("bedroom", "睡房", "Bedroom", 0, 3200, 2800, 2400, "master"),
      room("kitchen", "廚房", "Kitchen", 3600, 0, 1400, 1800, "kitchen"),
      room("bathroom", "浴室", "Bathroom", 3600, 1800, 1400, 1400, "bathroom"),
    ];
    return { id, name, bedrooms: 1, saleableArea, grossArea, rooms, openings: openingsFor(rooms) };
  }
  if (bedrooms === 2) {
    return create2BedUnit(id, name, saleableArea, grossArea, true);
  }
  return create3BedUnit(id, name, saleableArea, grossArea);
}
