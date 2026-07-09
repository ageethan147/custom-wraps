import { DesignStyle, StyleId, Room } from "@/types";

export const designStyles: DesignStyle[] = [
  {
    id: "modern",
    name: "現代簡約",
    nameEn: "Modern",
    description: "線條簡潔、色調中性，適合香港細單位",
    icon: "🏙️",
    wallColor: "#F5F5F5",
    floorColor: "#D4C4B0",
    accentColor: "#2196F3",
    roomColors: {
      living: "#ECEFF1",
      dining: "#E8EAF6",
      master: "#F3E5F5",
      bedroom: "#E0F2F1",
      kitchen: "#FFF8E1",
      bathroom: "#E1F5FE",
    },
    furnitureTint: "#607D8B",
  },
  {
    id: "japanese",
    name: "日式和風",
    nameEn: "Japanese",
    description: "原木色調、榻榻米元素、自然光感",
    icon: "🎌",
    wallColor: "#FAF3E8",
    floorColor: "#C4A882",
    accentColor: "#8D6E63",
    roomColors: {
      living: "#FFF8E7",
      dining: "#F5E6CC",
      master: "#EDE0D4",
      bedroom: "#E8DDD0",
      kitchen: "#FFF3E0",
      bathroom: "#E0E8E0",
    },
    furnitureTint: "#A1887F",
  },
  {
    id: "nordic",
    name: "北歐風",
    nameEn: "Nordic",
    description: "白色為主、木質點綴、明亮通透",
    icon: "❄️",
    wallColor: "#FFFFFF",
    floorColor: "#DEB887",
    accentColor: "#4FC3F7",
    roomColors: {
      living: "#FAFAFA",
      dining: "#F5F5F5",
      master: "#E8F5E9",
      bedroom: "#E3F2FD",
      kitchen: "#FFFDE7",
      bathroom: "#E0F7FA",
    },
    furnitureTint: "#BCAAA4",
  },
  {
    id: "industrial",
    name: "工業風",
    nameEn: "Industrial",
    description: "裸露磚牆、金屬元素、深色調",
    icon: "🏭",
    wallColor: "#B0BEC5",
    floorColor: "#78909C",
    accentColor: "#FF7043",
    roomColors: {
      living: "#CFD8DC",
      dining: "#B0BEC5",
      master: "#90A4AE",
      bedroom: "#78909C",
      kitchen: "#546E7A",
      bathroom: "#607D8B",
    },
    furnitureTint: "#455A64",
  },
  {
    id: "minimal",
    name: "極簡主義",
    nameEn: "Minimal",
    description: "少即是多，留白空間、功能性優先",
    icon: "⬜",
    wallColor: "#FFFFFF",
    floorColor: "#E0E0E0",
    accentColor: "#212121",
    roomColors: {
      living: "#FAFAFA",
      dining: "#F5F5F5",
      master: "#EEEEEE",
      bedroom: "#F5F5F5",
      kitchen: "#FAFAFA",
      bathroom: "#ECEFF1",
    },
    furnitureTint: "#9E9E9E",
  },
  {
    id: "chinese",
    name: "新中式",
    nameEn: "Modern Chinese",
    description: "傳統元素融合現代設計，深色木紋",
    icon: "🏮",
    wallColor: "#FFF8E1",
    floorColor: "#5D4037",
    accentColor: "#C62828",
    roomColors: {
      living: "#FFF3E0",
      dining: "#FFECB3",
      master: "#FBE9E7",
      bedroom: "#EFEBE9",
      kitchen: "#FFF8E1",
      bathroom: "#ECEFF1",
    },
    furnitureTint: "#4E342E",
  },
  {
    id: "luxury",
    name: "輕奢風",
    nameEn: "Luxury",
    description: "大理石紋、金屬點綴、高級質感",
    icon: "✨",
    wallColor: "#FAFAFA",
    floorColor: "#9E9E9E",
    accentColor: "#FFD700",
    roomColors: {
      living: "#F5F5F5",
      dining: "#EEEEEE",
      master: "#EDE7F6",
      bedroom: "#E8EAF6",
      kitchen: "#ECEFF1",
      bathroom: "#E0F2F1",
    },
    furnitureTint: "#424242",
  },
  {
    id: "coastal",
    name: "海岸風",
    nameEn: "Coastal",
    description: "藍白配色、自然材質、度假感",
    icon: "🌊",
    wallColor: "#E3F2FD",
    floorColor: "#D7CCC8",
    accentColor: "#0288D1",
    roomColors: {
      living: "#E1F5FE",
      dining: "#B3E5FC",
      master: "#E0F7FA",
      bedroom: "#E0F2F1",
      kitchen: "#FFFDE7",
      bathroom: "#E0F7FA",
    },
    furnitureTint: "#4FC3F7",
  },
  {
    id: "retro",
    name: "復古懷舊",
    nameEn: "Retro",
    description: "70-80年代元素、暖色調、懷舊感",
    icon: "📻",
    wallColor: "#FFF3E0",
    floorColor: "#A1887F",
    accentColor: "#E65100",
    roomColors: {
      living: "#FFE0B2",
      dining: "#FFCC80",
      master: "#FFAB91",
      bedroom: "#BCAAA4",
      kitchen: "#FFF8E1",
      bathroom: "#D7CCC8",
    },
    furnitureTint: "#795548",
  },
  {
    id: "wabi-sabi",
    name: "侘寂風",
    nameEn: "Wabi-Sabi",
    description: "不完美之美、自然材質、禪意空間",
    icon: "🍃",
    wallColor: "#EFEBE9",
    floorColor: "#A1887F",
    accentColor: "#8D6E63",
    roomColors: {
      living: "#D7CCC8",
      dining: "#BCAAA4",
      master: "#A1887F",
      bedroom: "#8D6E63",
      kitchen: "#D7CCC8",
      bathroom: "#B0BEC5",
    },
    furnitureTint: "#6D4C41",
  },
];

export function getStyleById(id: StyleId): DesignStyle {
  return designStyles.find((s) => s.id === id) || designStyles[0];
}

export function applyStyleToRooms(rooms: Room[], style: DesignStyle): Room[] {
  return rooms.map((room) => {
    const roomType = room.id.replace(/\d/g, "");
    const styleColor =
      style.roomColors[roomType] ||
      style.roomColors[room.id] ||
      style.wallColor;
    return { ...room, color: styleColor };
  });
}

export function getStyledFurnitureColor(
  baseColor: string,
  style: DesignStyle
): string {
  return style.furnitureTint;
}
