import { Estate, HousingType, Region } from "@/types";
import { hkIslandEstates } from "./hk-island";
import { kowloonEstates } from "./kowloon";
import { newTerritoriesEstates } from "./new-territories";

export const estates: Estate[] = [
  ...hkIslandEstates,
  ...kowloonEstates,
  ...newTerritoriesEstates,
];

export function getEstateById(id: string): Estate | undefined {
  return estates.find((e) => e.id === id);
}

export function getUnitType(estateId: string, unitTypeId: string) {
  const estate = getEstateById(estateId);
  return estate?.unitTypes.find((u) => u.id === unitTypeId);
}

export function getEstatesByRegion(region: Region): Estate[] {
  return estates.filter((e) => e.region === region);
}

export function getEstatesByHousingType(type: HousingType): Estate[] {
  return estates.filter((e) => e.housingType === type);
}

export function filterEstates(region?: Region, housingType?: HousingType): Estate[] {
  return estates.filter((e) => {
    if (region && e.region !== region) return false;
    if (housingType && e.housingType !== housingType) return false;
    return true;
  });
}

export function getDistricts(): string[] {
  return [...new Set(estates.map((e) => e.district))];
}

export function getEstatesByDistrict(district: string): Estate[] {
  return estates.filter((e) => e.district === district);
}

export function getEstateStats() {
  return {
    total: estates.length,
    byRegion: {
      "hk-island": getEstatesByRegion("hk-island").length,
      kowloon: getEstatesByRegion("kowloon").length,
      "new-territories": getEstatesByRegion("new-territories").length,
    },
    byHousingType: {
      private: getEstatesByHousingType("private").length,
      "public-housing": getEstatesByHousingType("public-housing").length,
      hos: getEstatesByHousingType("hos").length,
      "village-house": getEstatesByHousingType("village-house").length,
    },
  };
}
