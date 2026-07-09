import { MarketNewsItem, ParsedLaunch, HousingType } from "@/types";
import {
  DEVELOPER_KEYWORDS,
  DISTRICT_MAP,
  LAUNCH_KEYWORDS,
  SKIP_KEYWORDS,
  DEFAULT_HOUSING_TYPE,
} from "@/lib/marketConfig";

function slugify(name: string): string {
  const clean = name.replace(/[^\u4e00-\u9fff\w]/g, "").slice(0, 16);
  const hash = clean.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return `auto-${hash.toString(36)}`;
}

const INVALID_NAME_PATTERNS = [
  /[|｜：:【】]/,
  /^(銷情|購買|發售|周末|週末|香港|樓市|紅磡|即日|全盤|首批|沽清|升溫|熾熱|發布|公布|優惠|折讓|加推|錄得|成交|入伙|即刻|大型|萬伙|首季|首月|多個|大公|內地|焦點|五個|十個|本月|上月|季度|年度|分析|報告|評論|專欄|優質|焦點|熱門|首五)/,
  /(即日|全盤|首批|發售\d|伙即|新盤丨|客買|文匯|匯全|旗下|家庭|平台|臨海|東半|料撻|月圍|土瓜|牛池|新地|九建|恒地|會德|英皇|呎連|圍城|臨海|及首|盤丨|丨)/,
];

const ESTATE_SUFFIXES =
  /(?:苑|庭|閣|軒|居|府|城|灣|峰|月|山|海|湖|台|里|坊|匯|都|島|畔|門|鑄|璽|晉|玥|瑧|岸|邨|花園|豪庭|名門|天鑄|天璽|天晉|康城|半島|山莊|森)$/;

/** District names that should not be used as estate names */
const DISTRICT_ONLY = new Set([
  "粉嶺", "上水", "大埔", "元朗", "屯門", "荃灣", "沙田", "北區",
  "觀塘", "紅磡", "旺角", "九龍", "港島", "新界", "北部都", "深水灣",
  "淺水灣", "銅鑼灣", "中環", "西環", "東涌", "將軍澳", "馬鞍山",
  "土瓜灣", "牛池灣", "東半山", "港島",
]);

function isValidEstateName(name: string): boolean {
  if (name.length < 2 || name.length > 8) return false;
  if (!/^[\u4e00-\u9fff]+$/.test(name)) return false;
  if (DISTRICT_ONLY.has(name)) return false;
  if (INVALID_NAME_PATTERNS.some((p) => p.test(name))) return false;
  if (SKIP_KEYWORDS.some((k) => name.includes(k))) return false;
  if (!ESTATE_SUFFIXES.test(name)) return false;
  return true;
}

function extractEstateName(title: string): string | null {
  const quoted = title.match(/[「《]([^」》]{2,8})[」》]/);
  if (quoted?.[1] && isValidEstateName(quoted[1].trim())) {
    return quoted[1].trim();
  }

  const suffixMatch = title.match(
    /([一-龥]{2,6}(?:苑|庭|閣|軒|居|府|城|灣|峰|月|山|海|湖|台|里|坊|匯|都|島|畔|玥|瑧|岸|豪庭|花園|半島|康城|名門|山莊|森))/
  );
  if (suffixMatch?.[1] && isValidEstateName(suffixMatch[1])) {
    return suffixMatch[1];
  }

  return null;
}

function extractDistrict(text: string): (typeof DISTRICT_MAP)[string] | null {
  for (const [keyword, info] of Object.entries(DISTRICT_MAP)) {
    if (text.includes(keyword)) return info;
  }
  return null;
}

function extractDeveloper(text: string): string {
  for (const [keyword, developer] of Object.entries(DEVELOPER_KEYWORDS)) {
    if (text.includes(keyword)) return developer;
  }
  return "待確認";
}

function extractUnits(text: string): [number, number, boolean?][] {
  const units: [number, number, boolean?][] = [];
  const areaMatches = [...text.matchAll(/(\d{2,4})\s*呎/g)];

  for (const match of areaMatches) {
    const area = parseInt(match[1], 10);
    if (area < 150 || area > 3000) continue;

    const context = text.slice(
      Math.max(0, match.index! - 30),
      match.index! + 30
    );
    let bedrooms = 2;
    const brMatch = context.match(/(\d)\s*房/);
    if (brMatch) bedrooms = parseInt(brMatch[1], 10);
    else if (area < 300) bedrooms = 0;
    else if (area < 450) bedrooms = 1;
    else if (area < 650) bedrooms = 2;
    else if (area < 900) bedrooms = 3;
    else bedrooms = 4;

    const exists = units.some(
      ([b, a]) => b === bedrooms && Math.abs(a - area) < 20
    );
    if (!exists) units.push([bedrooms, area, area < 500]);
  }

  if (units.length === 0) {
    const brMatches = [...text.matchAll(/(\d)\s*房/g)];
    for (const match of brMatches) {
      const br = parseInt(match[1], 10);
      const defaultArea = [0, 350, 480, 650, 900][br] || 480;
      units.push([br, defaultArea, defaultArea < 500]);
    }
  }

  if (units.length === 0) {
    units.push([2, 480, true], [3, 650]);
  }

  return units.slice(0, 4);
}

function inferHousingType(text: string): HousingType {
  if (/公屋|公共房屋|房委會/.test(text)) return "public-housing";
  if (/居屋|HOS|資助出售/.test(text)) return "hos";
  if (/村屋|丁屋/.test(text)) return "village-house";
  return DEFAULT_HOUSING_TYPE;
}

function shouldProcess(title: string): boolean {
  if (SKIP_KEYWORDS.some((k) => title.includes(k))) return false;
  return LAUNCH_KEYWORDS.some((k) => title.includes(k));
}

export function parseRssXml(xml: string): MarketNewsItem[] {
  const items: MarketNewsItem[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const block = match[1];
    const title = block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/)?.[1]?.trim();
    const link = block.match(/<link>([\s\S]*?)<\/link>/)?.[1]?.trim();
    const pubDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1]?.trim() || new Date().toISOString();
    const description = block.match(/<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/)?.[1]?.trim();

    if (title && link) {
      items.push({ title: decodeHtml(title), link, pubDate, description: description ? decodeHtml(description) : undefined });
    }
  }
  return items;
}

function decodeHtml(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, "");
}

export function parseNewsToLaunch(item: MarketNewsItem): ParsedLaunch | null {
  if (!shouldProcess(item.title)) return null;

  const fullText = `${item.title} ${item.description || ""}`;
  const name = extractEstateName(item.title);
  if (!name) return null;

  const districtInfo = extractDistrict(fullText) || {
    district: "待確認",
    districtEn: "TBC",
    region: "kowloon" as const,
  };

  const year = new Date(item.pubDate).getFullYear();

  return {
    name,
    nameEn: name,
    district: districtInfo.district,
    districtEn: districtInfo.districtEn,
    region: districtInfo.region,
    developer: extractDeveloper(fullText),
    housingType: inferHousingType(fullText),
    units: extractUnits(fullText),
    yearBuilt: year >= 2020 ? year : new Date().getFullYear(),
    announcedAt: new Date(item.pubDate).toISOString(),
    sourceUrl: item.link,
    sourceTitle: item.title,
  };
}

export function launchToCatalogEntry(launch: ParsedLaunch, existingIds: Set<string>) {
  let baseId = slugify(launch.name);
  let id = baseId;
  let counter = 1;
  while (existingIds.has(id)) {
    id = `${baseId}-${counter++}`;
  }
  existingIds.add(id);

  return {
    id,
    name: launch.name,
    nameEn: launch.nameEn || launch.name,
    region: launch.region,
    district: launch.district,
    districtEn: launch.districtEn || launch.district,
    housingType: launch.housingType,
    developer: launch.developer,
    yearBuilt: launch.yearBuilt,
    units: launch.units,
    source: "market" as const,
    announcedAt: launch.announcedAt,
    sourceUrl: launch.sourceUrl,
    sourceTitle: launch.sourceTitle,
  };
}

export function isDuplicateName(name: string, existingNames: Set<string>): boolean {
  const normalized = name.replace(/\s/g, "").toLowerCase();
  for (const existing of existingNames) {
    const ex = existing.replace(/\s/g, "").toLowerCase();
    if (ex === normalized || ex.includes(normalized) || normalized.includes(ex)) {
      return true;
    }
  }
  return false;
}
