import { Estate } from "@/types";

export const estates: Estate[] = [
  {
    id: "south-horizons",
    name: "海怡半島",
    nameEn: "South Horizons",
    district: "南區",
    districtEn: "Southern",
    developer: "長實 / 匯豐",
    yearBuilt: 1991,
    unitTypes: [
      {
        id: "sh-2br-527",
        name: "2房 527呎",
        bedrooms: 2,
        saleableArea: 527,
        grossArea: 680,
        rooms: [
          { id: "living", name: "客廳", nameEn: "Living Room", x: 0, y: 0, width: 3200, height: 3500, color: "#E8F4FD" },
          { id: "dining", name: "飯廳", nameEn: "Dining", x: 3200, y: 0, width: 2200, height: 2000, color: "#FFF3E0" },
          { id: "master", name: "主人房", nameEn: "Master Bedroom", x: 0, y: 3500, width: 2800, height: 3200, color: "#F3E5F5" },
          { id: "bedroom2", name: "睡房2", nameEn: "Bedroom 2", x: 2800, y: 3500, width: 2600, height: 2600, color: "#E8F5E9" },
          { id: "kitchen", name: "廚房", nameEn: "Kitchen", x: 5400, y: 0, width: 2000, height: 2200, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 5400, y: 2200, width: 2000, height: 2000, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 1600, y: 0, width: 900, type: "door" },
          { id: "win-living", roomId: "living", x: 800, y: 0, width: 1200, type: "window" },
          { id: "win-master", roomId: "master", x: 700, y: 3500, width: 1400, type: "window" },
          { id: "win-bedroom2", roomId: "bedroom2", x: 3500, y: 3500, width: 1000, type: "window" },
        ],
      },
      {
        id: "sh-3br-768",
        name: "3房 768呎",
        bedrooms: 3,
        saleableArea: 768,
        grossArea: 980,
        rooms: [
          { id: "living", name: "客廳", nameEn: "Living Room", x: 0, y: 0, width: 3800, height: 4000, color: "#E8F4FD" },
          { id: "dining", name: "飯廳", nameEn: "Dining", x: 3800, y: 0, width: 2400, height: 2200, color: "#FFF3E0" },
          { id: "master", name: "主人房", nameEn: "Master Bedroom", x: 0, y: 4000, width: 3200, height: 3400, color: "#F3E5F5" },
          { id: "bedroom2", name: "睡房2", nameEn: "Bedroom 2", x: 3200, y: 4000, width: 2800, height: 2800, color: "#E8F5E9" },
          { id: "bedroom3", name: "睡房3", nameEn: "Bedroom 3", x: 6000, y: 4000, width: 2200, height: 2400, color: "#FCE4EC" },
          { id: "kitchen", name: "廚房", nameEn: "Kitchen", x: 6200, y: 0, width: 2000, height: 2400, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 6200, y: 2400, width: 2000, height: 1600, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 1900, y: 0, width: 1000, type: "door" },
          { id: "win-living", roomId: "living", x: 1000, y: 0, width: 1600, type: "window" },
          { id: "win-master", roomId: "master", x: 900, y: 4000, width: 1400, type: "window" },
        ],
      },
    ],
  },
  {
    id: "taikoo-shing",
    name: "太古城",
    nameEn: "Taikoo Shing",
    district: "東區",
    districtEn: "Eastern",
    developer: "太古地產",
    yearBuilt: 1978,
    unitTypes: [
      {
        id: "ts-2br-583",
        name: "2房 583呎",
        bedrooms: 2,
        saleableArea: 583,
        grossArea: 750,
        rooms: [
          { id: "living", name: "客廳", nameEn: "Living Room", x: 0, y: 0, width: 3400, height: 3600, color: "#E8F4FD" },
          { id: "dining", name: "飯廳", nameEn: "Dining", x: 3400, y: 0, width: 2000, height: 1800, color: "#FFF3E0" },
          { id: "master", name: "主人房", nameEn: "Master Bedroom", x: 0, y: 3600, width: 3000, height: 3000, color: "#F3E5F5" },
          { id: "bedroom2", name: "睡房2", nameEn: "Bedroom 2", x: 3000, y: 3600, width: 2400, height: 2400, color: "#E8F5E9" },
          { id: "kitchen", name: "廚房", nameEn: "Kitchen", x: 5400, y: 0, width: 1800, height: 2000, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 5400, y: 2000, width: 1800, height: 1800, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 1700, y: 0, width: 900, type: "door" },
          { id: "win-living", roomId: "living", x: 900, y: 0, width: 1400, type: "window" },
          { id: "win-master", roomId: "master", x: 800, y: 3600, width: 1400, type: "window" },
        ],
      },
    ],
  },
  {
    id: "lohas-park",
    name: "日出康城",
    nameEn: "LOHAS Park",
    district: "將軍澳",
    districtEn: "Sai Kung",
    developer: "港鐵 / 長實",
    yearBuilt: 2009,
    unitTypes: [
      {
        id: "lp-1br-355",
        name: "1房 355呎",
        bedrooms: 1,
        saleableArea: 355,
        grossArea: 480,
        rooms: [
          { id: "living", name: "開放式客飯廳", nameEn: "Open Plan Living", x: 0, y: 0, width: 4200, height: 3800, color: "#E8F4FD" },
          { id: "bedroom", name: "睡房", nameEn: "Bedroom", x: 0, y: 3800, width: 3200, height: 2800, color: "#F3E5F5" },
          { id: "kitchen", name: "廚房", nameEn: "Kitchen", x: 4200, y: 0, width: 1600, height: 2000, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 4200, y: 2000, width: 1600, height: 1800, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 2100, y: 0, width: 900, type: "door" },
          { id: "win-living", roomId: "living", x: 1200, y: 0, width: 1800, type: "window" },
          { id: "win-bedroom", roomId: "bedroom", x: 1000, y: 3800, width: 1200, type: "window" },
        ],
      },
      {
        id: "lp-2br-489",
        name: "2房 489呎",
        bedrooms: 2,
        saleableArea: 489,
        grossArea: 620,
        rooms: [
          { id: "living", name: "客廳", nameEn: "Living Room", x: 0, y: 0, width: 3000, height: 3200, color: "#E8F4FD" },
          { id: "dining", name: "飯廳", nameEn: "Dining", x: 3000, y: 0, width: 2000, height: 1800, color: "#FFF3E0" },
          { id: "master", name: "主人房", nameEn: "Master Bedroom", x: 0, y: 3200, width: 2600, height: 2800, color: "#F3E5F5" },
          { id: "bedroom2", name: "睡房2", nameEn: "Bedroom 2", x: 2600, y: 3200, width: 2400, height: 2400, color: "#E8F5E9" },
          { id: "kitchen", name: "廚房", nameEn: "Kitchen", x: 5000, y: 0, width: 1800, height: 2000, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 5000, y: 2000, width: 1800, height: 1800, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 1500, y: 0, width: 900, type: "door" },
          { id: "win-living", roomId: "living", x: 700, y: 0, width: 1200, type: "window" },
        ],
      },
    ],
  },
  {
    id: "kai-tak",
    name: "啟德發展區",
    nameEn: "Kai Tak Development",
    district: "九龍城",
    districtEn: "Kowloon City",
    developer: "多個發展商",
    yearBuilt: 2021,
    unitTypes: [
      {
        id: "kt-2br-448",
        name: "2房 448呎",
        bedrooms: 2,
        saleableArea: 448,
        grossArea: 580,
        rooms: [
          { id: "living", name: "客廳", nameEn: "Living Room", x: 0, y: 0, width: 2800, height: 3000, color: "#E8F4FD" },
          { id: "dining", name: "飯廳", nameEn: "Dining", x: 2800, y: 0, width: 1800, height: 1600, color: "#FFF3E0" },
          { id: "master", name: "主人房", nameEn: "Master Bedroom", x: 0, y: 3000, width: 2400, height: 2600, color: "#F3E5F5" },
          { id: "bedroom2", name: "睡房2", nameEn: "Bedroom 2", x: 2400, y: 3000, width: 2200, height: 2200, color: "#E8F5E9" },
          { id: "kitchen", name: "開放式廚房", nameEn: "Open Kitchen", x: 4600, y: 0, width: 1600, height: 1800, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 4600, y: 1800, width: 1600, height: 1600, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 1400, y: 0, width: 900, type: "door" },
          { id: "win-living", roomId: "living", x: 600, y: 0, width: 1400, type: "window" },
          { id: "win-master", roomId: "master", x: 600, y: 3000, width: 1200, type: "window" },
        ],
      },
      {
        id: "kt-3br-650",
        name: "3房 650呎",
        bedrooms: 3,
        saleableArea: 650,
        grossArea: 820,
        rooms: [
          { id: "living", name: "客廳", nameEn: "Living Room", x: 0, y: 0, width: 3400, height: 3600, color: "#E8F4FD" },
          { id: "dining", name: "飯廳", nameEn: "Dining", x: 3400, y: 0, width: 2200, height: 2000, color: "#FFF3E0" },
          { id: "master", name: "主人房", nameEn: "Master Bedroom", x: 0, y: 3600, width: 3000, height: 3000, color: "#F3E5F5" },
          { id: "bedroom2", name: "睡房2", nameEn: "Bedroom 2", x: 3000, y: 3600, width: 2600, height: 2600, color: "#E8F5E9" },
          { id: "bedroom3", name: "睡房3", nameEn: "Bedroom 3", x: 5600, y: 3600, width: 2000, height: 2200, color: "#FCE4EC" },
          { id: "kitchen", name: "廚房", nameEn: "Kitchen", x: 5600, y: 0, width: 2000, height: 2200, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 5600, y: 2200, width: 2000, height: 1400, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 1700, y: 0, width: 1000, type: "door" },
          { id: "win-living", roomId: "living", x: 900, y: 0, width: 1600, type: "window" },
        ],
      },
    ],
  },
  {
    id: "city-one",
    name: "沙田第一城",
    nameEn: "City One Shatin",
    district: "沙田",
    districtEn: "Sha Tin",
    developer: "新鴻基 / 長實",
    yearBuilt: 1981,
    unitTypes: [
      {
        id: "co-3br-820",
        name: "3房 820呎",
        bedrooms: 3,
        saleableArea: 820,
        grossArea: 1050,
        rooms: [
          { id: "living", name: "客廳", nameEn: "Living Room", x: 0, y: 0, width: 4000, height: 4200, color: "#E8F4FD" },
          { id: "dining", name: "飯廳", nameEn: "Dining", x: 4000, y: 0, width: 2600, height: 2400, color: "#FFF3E0" },
          { id: "master", name: "主人房", nameEn: "Master Bedroom", x: 0, y: 4200, width: 3400, height: 3400, color: "#F3E5F5" },
          { id: "bedroom2", name: "睡房2", nameEn: "Bedroom 2", x: 3400, y: 4200, width: 3000, height: 3000, color: "#E8F5E9" },
          { id: "bedroom3", name: "睡房3", nameEn: "Bedroom 3", x: 6400, y: 4200, width: 2600, height: 2600, color: "#FCE4EC" },
          { id: "kitchen", name: "廚房", nameEn: "Kitchen", x: 6600, y: 0, width: 2400, height: 2600, color: "#FFFDE7" },
          { id: "bathroom", name: "浴室", nameEn: "Bathroom", x: 6600, y: 2600, width: 2400, height: 1600, color: "#E0F7FA" },
        ],
        openings: [
          { id: "door-living", roomId: "living", x: 2000, y: 0, width: 1000, type: "door" },
          { id: "win-living", roomId: "living", x: 1100, y: 0, width: 1800, type: "window" },
          { id: "win-master", roomId: "master", x: 1000, y: 4200, width: 1400, type: "window" },
        ],
      },
    ],
  },
];

export function getEstateById(id: string): Estate | undefined {
  return estates.find((e) => e.id === id);
}

export function getUnitType(estateId: string, unitTypeId: string) {
  const estate = getEstateById(estateId);
  return estate?.unitTypes.find((u) => u.id === unitTypeId);
}

export function getDistricts(): string[] {
  return [...new Set(estates.map((e) => e.district))];
}

export function getEstatesByDistrict(district: string): Estate[] {
  return estates.filter((e) => e.district === district);
}
