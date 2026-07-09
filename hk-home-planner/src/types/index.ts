export interface Point {
  x: number;
  y: number;
}

export interface Room {
  id: string;
  name: string;
  nameEn: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface WallOpening {
  id: string;
  roomId: string;
  x: number;
  y: number;
  width: number;
  type: "door" | "window";
}

export interface UnitType {
  id: string;
  name: string;
  bedrooms: number;
  saleableArea: number;
  grossArea: number;
  rooms: Room[];
  openings: WallOpening[];
}

export interface Estate {
  id: string;
  name: string;
  nameEn: string;
  district: string;
  districtEn: string;
  developer: string;
  yearBuilt: number;
  unitTypes: UnitType[];
}

export interface FurnitureItem {
  id: string;
  name: string;
  nameEn: string;
  category: FurnitureCategory;
  width: number;
  height: number;
  color: string;
  icon: string;
  description: string;
}

export type FurnitureCategory =
  | "sofa"
  | "bed"
  | "table"
  | "storage"
  | "appliance"
  | "decor";

export interface PlacedFurniture {
  id: string;
  furnitureId: string;
  roomId: string;
  x: number;
  y: number;
  rotation: 0 | 90 | 180 | 270;
}

export interface DesignProject {
  estateId: string;
  unitTypeId: string;
  placedFurniture: PlacedFurniture[];
  stylePreference?: StylePreference;
}

export type StylePreference =
  | "modern"
  | "japanese"
  | "nordic"
  | "industrial"
  | "minimal";

export interface GuideStep {
  id: number;
  title: string;
  description: string;
  tips: string[];
}
