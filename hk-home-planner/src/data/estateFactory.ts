import { Estate, UnitType } from "@/types";
import { EstateCatalogEntry } from "@/data/estateCatalog";
import {
  createStudioUnit,
  create1BedUnit,
  create2BedUnit,
  create3BedUnit,
  create4BedUnit,
  createVillageHouseUnit,
  createPublicHousingUnit,
} from "@/data/estateHelpers";

function grossArea(saleable: number, housingType: Estate["housingType"]): number {
  const ratio =
    housingType === "public-housing"
      ? 1.29
      : housingType === "hos"
        ? 1.28
        : housingType === "village-house"
          ? 1.5
          : 1.28;
  return Math.round(saleable * ratio);
}

function buildUnit(
  estateId: string,
  bedrooms: number,
  saleableArea: number,
  housingType: Estate["housingType"],
  compact?: boolean
): UnitType {
  const id = `${estateId}-${bedrooms}br-${saleableArea}`;
  const gross = grossArea(saleableArea, housingType);
  const brLabel =
    bedrooms === 0 ? "開放式" : `${bedrooms}房`;
  const name = `${brLabel} ${saleableArea}呎`;

  if (housingType === "village-house") {
    return createVillageHouseUnit(id, name, saleableArea, gross);
  }
  if (housingType === "public-housing") {
    return createPublicHousingUnit(id, name, bedrooms, saleableArea, gross);
  }

  switch (bedrooms) {
    case 0:
      return createStudioUnit(id, name, saleableArea, gross);
    case 1:
      return create1BedUnit(id, name, saleableArea, gross);
    case 2:
      return create2BedUnit(id, name, saleableArea, gross, compact ?? saleableArea < 500);
    case 3:
      return create3BedUnit(id, name, saleableArea, gross);
    case 4:
      return create4BedUnit(id, name, saleableArea, gross);
    default:
      return create3BedUnit(id, name, saleableArea, gross);
  }
}

export function buildEstateFromCatalog(entry: EstateCatalogEntry): Estate {
  return {
    id: entry.id,
    name: entry.name,
    nameEn: entry.nameEn,
    region: entry.region,
    district: entry.district,
    districtEn: entry.districtEn,
    housingType: entry.housingType,
    developer: entry.developer,
    yearBuilt: entry.yearBuilt,
    unitTypes: entry.units.map(([bedrooms, area, compact]) =>
      buildUnit(entry.id, bedrooms, area, entry.housingType, compact)
    ),
    source: entry.source || "catalog",
    announcedAt: entry.announcedAt,
    sourceUrl: entry.sourceUrl,
    sourceTitle: entry.sourceTitle,
  };
}

export function buildAllEstates(catalog: EstateCatalogEntry[]): Estate[] {
  return catalog.map(buildEstateFromCatalog);
}
