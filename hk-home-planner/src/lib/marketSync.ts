import fs from "fs";
import path from "path";
import { Estate, MarketNewsItem, SyncResult } from "@/types";
import { EstateCatalogEntry, estateCatalog } from "@/data/estateCatalog";
import { buildAllEstates, buildEstateFromCatalog } from "@/data/estateFactory";
import { MARKET_RSS_SOURCES } from "@/lib/marketConfig";
import {
  parseRssXml,
  parseNewsToLaunch,
  launchToCatalogEntry,
  isDuplicateName,
} from "@/lib/marketNewsParser";

const AUTO_ESTATES_PATH = path.join(
  process.cwd(),
  "src/data/autoEstates.json"
);

export function readAutoEstates(): EstateCatalogEntry[] {
  try {
    const raw = fs.readFileSync(AUTO_ESTATES_PATH, "utf-8");
    return JSON.parse(raw) as EstateCatalogEntry[];
  } catch {
    return [];
  }
}

export function writeAutoEstates(entries: EstateCatalogEntry[]): void {
  fs.writeFileSync(AUTO_ESTATES_PATH, JSON.stringify(entries, null, 2), "utf-8");
}

export function getAllEstates(): Estate[] {
  const auto = readAutoEstates();
  return buildAllEstates([...estateCatalog, ...auto]);
}

export function getExistingNames(): Set<string> {
  const auto = readAutoEstates();
  const all = [...estateCatalog, ...auto];
  return new Set(all.map((e) => e.name));
}

export function getExistingIds(): Set<string> {
  const auto = readAutoEstates();
  const all = [...estateCatalog, ...auto];
  return new Set(all.map((e) => e.id));
}

async function fetchRssFeed(url: string): Promise<MarketNewsItem[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "HK-Home-Planner/1.0" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    return parseRssXml(xml);
  } finally {
    clearTimeout(timeout);
  }
}

export async function syncMarketLaunches(): Promise<SyncResult> {
  const errors: string[] = [];
  let fetchedArticles = 0;
  let parsedLaunches = 0;
  const newEntries: EstateCatalogEntry[] = [];
  const existingNames = getExistingNames();
  const existingIds = getExistingIds();
  const autoEstates = readAutoEstates();

  for (const source of MARKET_RSS_SOURCES) {
    try {
      const articles = await fetchRssFeed(source.url);
      fetchedArticles += articles.length;

      for (const article of articles) {
        const launch = parseNewsToLaunch(article);
        if (!launch) continue;
        parsedLaunches++;

        if (isDuplicateName(launch.name, existingNames)) continue;

        const entry = launchToCatalogEntry(launch, existingIds);
        const catalogEntry: EstateCatalogEntry = {
          id: entry.id,
          name: entry.name,
          nameEn: entry.nameEn,
          region: entry.region,
          district: entry.district,
          districtEn: entry.districtEn,
          housingType: entry.housingType,
          developer: entry.developer,
          yearBuilt: entry.yearBuilt,
          units: entry.units,
          source: "market",
          announcedAt: entry.announcedAt,
          sourceUrl: entry.sourceUrl,
          sourceTitle: entry.sourceTitle,
        };

        newEntries.push(catalogEntry);
        existingNames.add(launch.name);
      }
    } catch (err) {
      errors.push(
        `${source.name}: ${err instanceof Error ? err.message : "未知錯誤"}`
      );
    }
  }

  if (newEntries.length > 0) {
    writeAutoEstates([...autoEstates, ...newEntries]);
  }

  const newEstates = newEntries.map(buildEstateFromCatalog);

  return {
    syncedAt: new Date().toISOString(),
    fetchedArticles,
    parsedLaunches,
    added: newEntries.length,
    skipped: parsedLaunches - newEntries.length,
    newEstates,
    errors,
  };
}

export function getMarketEstates(): Estate[] {
  return readAutoEstates().map(buildEstateFromCatalog);
}
