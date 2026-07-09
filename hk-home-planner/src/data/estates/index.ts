import { Estate, HousingType, Region } from "@/types";
import { estateCatalog } from "@/data/estateCatalog";
import autoEstatesData from "@/data/autoEstates.json";
import { EstateCatalogEntry } from "@/data/estateCatalog";
import { buildAllEstates } from "@/data/estateFactory";

const autoEstates = autoEstatesData as EstateCatalogEntry[];

export const estates: Estate[] = buildAllEstates([
  ...estateCatalog,
  ...autoEstates,
]);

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

export function getMarketEstatesList(): Estate[] {
  return estates.filter((e) => e.source === "market");
}

export function filterEstates(
  region?: Region,
  housingType?: HousingType,
  searchQuery?: string,
  marketOnly?: boolean
): Estate[] {
  const q = searchQuery?.trim().toLowerCase();
  return estates.filter((e) => {
    if (region && e.region !== region) return false;
    if (housingType && e.housingType !== housingType) return false;
    if (marketOnly && e.source !== "market") return false;
    if (q) {
      const haystack = [
        e.name,
        e.nameEn,
        e.district,
        e.districtEn,
        e.developer,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function getDistricts(): string[] {
  return [...new Set(estates.map((e) => e.district))].sort();
}

export function getEstatesByDistrict(district: string): Estate[] {
  return estates.filter((e) => e.district === district);
}

export function getEstateStats() {
  const unitCount = estates.reduce((sum, e) => sum + e.unitTypes.length, 0);
  const marketCount = estates.filter((e) => e.source === "market").length;
  return {
    total: estates.length,
    unitTypes: unitCount,
    marketLaunches: marketCount,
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
