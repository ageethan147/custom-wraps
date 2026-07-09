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

export type Region = "hk-island" | "kowloon" | "new-territories";

export type HousingType =
  | "private"
  | "public-housing"
  | "hos"
  | "village-house";

export interface Estate {
  id: string;
  name: string;
  nameEn: string;
  region: Region;
  district: string;
  districtEn: string;
  housingType: HousingType;
  developer: string;
  yearBuilt: number;
  unitTypes: UnitType[];
  /** 資料來源：catalog=手動收錄，market=市場消息自動加入 */
  source?: "catalog" | "market";
  announcedAt?: string;
  sourceUrl?: string;
  sourceTitle?: string;
}

export interface MarketNewsItem {
  title: string;
  link: string;
  pubDate: string;
  description?: string;
}

export interface ParsedLaunch {
  name: string;
  nameEn?: string;
  district: string;
  districtEn?: string;
  region: Region;
  developer: string;
  housingType: HousingType;
  units: [number, number, boolean?][];
  yearBuilt: number;
  announcedAt: string;
  sourceUrl: string;
  sourceTitle: string;
}

export interface SyncResult {
  syncedAt: string;
  fetchedArticles: number;
  parsedLaunches: number;
  added: number;
  skipped: number;
  newEstates: Estate[];
  errors: string[];
}

export interface FurnitureItem {
  id: string;
  name: string;
  nameEn: string;
  category: FurnitureCategory;
  width: number;
  height: number;
  depth?: number;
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
  styleId: StyleId;
  createdAt: string;
  notes?: string;
}

export type StyleId =
  | "modern"
  | "japanese"
  | "nordic"
  | "industrial"
  | "minimal"
  | "chinese"
  | "luxury"
  | "coastal"
  | "retro"
  | "wabi-sabi";

export interface DesignStyle {
  id: StyleId;
  name: string;
  nameEn: string;
  description: string;
  icon: string;
  wallColor: string;
  floorColor: string;
  accentColor: string;
  roomColors: Record<string, string>;
  furnitureTint: string;
}

export interface GuideStep {
  id: number;
  title: string;
  description: string;
  tips: string[];
}

export const REGION_LABELS: Record<Region, string> = {
  "hk-island": "香港島",
  kowloon: "九龍",
  "new-territories": "新界",
};

export const HOUSING_TYPE_LABELS: Record<HousingType, string> = {
  private: "私人屋苑",
  "public-housing": "公屋",
  hos: "居屋",
  "village-house": "村屋",
};
