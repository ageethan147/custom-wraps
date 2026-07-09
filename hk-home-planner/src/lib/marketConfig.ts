import { Region, HousingType } from "@/types";

export const MARKET_RSS_SOURCES = [
  {
    id: "google-new-launch",
    name: "Google 新聞 — 香港新盤發售",
    url: "https://news.google.com/rss/search?q=%E9%A6%99%E6%B8%AF+%E6%96%B0%E7%9B%A4+%E7%99%BC%E5%94%AE&hl=zh-HK&gl=HK&ceid=HK:zh-Hant",
  },
  {
    id: "google-property",
    name: "Google 新聞 — 香港樓市",
    url: "https://news.google.com/rss/search?q=%E9%A6%99%E6%B8%AF+%E6%A8%93%E5%B8%82+%E6%96%B0%E7%9B%A4&hl=zh-HK&gl=HK&ceid=HK:zh-Hant",
  },
  {
    id: "google-kai-tak",
    name: "Google 新聞 — 啟德新盤",
    url: "https://news.google.com/rss/search?q=%E5%95%9F%E5%BE%B7+%E6%96%B0%E7%9B%A4&hl=zh-HK&gl=HK&ceid=HK:zh-Hant",
  },
];

export const DEVELOPER_KEYWORDS: Record<string, string> = {
  新鴻基: "新鴻基",
  長實: "長實",
  長江: "長實",
  信和: "信和",
  恒基: "恒基",
  會德豐: "會德豐",
  太古: "太古地產",
  置地: "香港置地",
  华润: "華潤",
  華潤: "華潤",
  中國海外: "中國海外",
  宏利: "宏利",
  房委會: "房委會",
  港鐵: "港鐵",
  利嘉閣: "多個",
  美聯: "多個",
};

export const DISTRICT_MAP: Record<
  string,
  { district: string; districtEn: string; region: Region }
> = {
  中西區: { district: "中西區", districtEn: "Central & Western", region: "hk-island" },
  中環: { district: "中西區", districtEn: "Central & Western", region: "hk-island" },
  西環: { district: "中西區", districtEn: "Central & Western", region: "hk-island" },
  堅尼地城: { district: "中西區", districtEn: "Central & Western", region: "hk-island" },
  灣仔: { district: "灣仔", districtEn: "Wan Chai", region: "hk-island" },
  銅鑼灣: { district: "灣仔", districtEn: "Wan Chai", region: "hk-island" },
  東區: { district: "東區", districtEn: "Eastern", region: "hk-island" },
  北角: { district: "北角", districtEn: "North Point", region: "hk-island" },
  鰂魚涌: { district: "鰂魚涌", districtEn: "Quarry Bay", region: "hk-island" },
  太古城: { district: "東區", districtEn: "Eastern", region: "hk-island" },
  柴灣: { district: "柴灣", districtEn: "Chai Wan", region: "hk-island" },
  南區: { district: "南區", districtEn: "Southern", region: "hk-island" },
  薄扶林: { district: "薄扶林", districtEn: "Pok Fu Lam", region: "hk-island" },
  香港仔: { district: "南區", districtEn: "Southern", region: "hk-island" },
  海怡: { district: "南區", districtEn: "Southern", region: "hk-island" },
  九龍城: { district: "九龍城", districtEn: "Kowloon City", region: "kowloon" },
  啟德: { district: "九龍城", districtEn: "Kowloon City", region: "kowloon" },
  土瓜灣: { district: "土瓜灣", districtEn: "To Kwa Wan", region: "kowloon" },
  紅磡: { district: "紅磡", districtEn: "Hung Hom", region: "kowloon" },
  何文田: { district: "九龍城", districtEn: "Kowloon City", region: "kowloon" },
  油尖旺: { district: "油尖旺", districtEn: "Yau Tsim Mong", region: "kowloon" },
  尖沙咀: { district: "油尖旺", districtEn: "Yau Tsim Mong", region: "kowloon" },
  旺角: { district: "油尖旺", districtEn: "Yau Tsim Mong", region: "kowloon" },
  九龍站: { district: "油尖旺", districtEn: "Yau Tsim Mong", region: "kowloon" },
  深水埗: { district: "深水埗", districtEn: "Sham Shui Po", region: "kowloon" },
  長沙灣: { district: "深水埗", districtEn: "Sham Shui Po", region: "kowloon" },
  黃大仙: { district: "黃大仙", districtEn: "Wong Tai Sin", region: "kowloon" },
  鑽石山: { district: "黃大仙", districtEn: "Wong Tai Sin", region: "kowloon" },
  觀塘: { district: "觀塘", districtEn: "Kwun Tong", region: "kowloon" },
  牛頭角: { district: "牛頭角", districtEn: "Ngau Tau Kok", region: "kowloon" },
  九龍灣: { district: "九龍灣", districtEn: "Kowloon Bay", region: "kowloon" },
  將軍澳: { district: "將軍澳", districtEn: "Tseung Kwan O", region: "new-territories" },
  沙田: { district: "沙田", districtEn: "Sha Tin", region: "new-territories" },
  馬鞍山: { district: "馬鞍山", districtEn: "Ma On Shan", region: "new-territories" },
  大埔: { district: "大埔", districtEn: "Tai Po", region: "new-territories" },
  元朗: { district: "元朗", districtEn: "Yuen Long", region: "new-territories" },
  天水圍: { district: "天水圍", districtEn: "Tin Shui Wai", region: "new-territories" },
  屯門: { district: "屯門", districtEn: "Tuen Mun", region: "new-territories" },
  荃灣: { district: "荃灣", districtEn: "Tsuen Wan", region: "new-territories" },
  葵涌: { district: "葵青", districtEn: "Kwai Tsing", region: "new-territories" },
  青衣: { district: "青衣", districtEn: "Tsing Yi", region: "new-territories" },
  北區: { district: "北區", districtEn: "North", region: "new-territories" },
  上水: { district: "北區", districtEn: "North", region: "new-territories" },
  粉嶺: { district: "北區", districtEn: "North", region: "new-territories" },
  東涌: { district: "東涌", districtEn: "Tung Chung", region: "new-territories" },
  離島: { district: "離島", districtEn: "Islands", region: "new-territories" },
  西貢: { district: "西貢", districtEn: "Sai Kung", region: "new-territories" },
};

/** 新樓盤關鍵字 — 標題含這些詞才會被解析 */
export const LAUNCH_KEYWORDS = [
  "新盤",
  "開售",
  "推售",
  "首發",
  "開放",
  "預售",
  "樓盤",
  "項目",
  "單位",
  "發售",
  "入伙",
  "現樓",
];

/** 非新樓盤 — 標題含這些詞會跳過 */
export const SKIP_KEYWORDS = [
  "二手",
  "成交",
  "租賃",
  "租金",
  "樓價指数",
  "樓價指數",
  "十大屋苑",
  "按揭",
  "加息",
  "減息",
  "金管局",
  "差餉",
];

export const DEFAULT_HOUSING_TYPE: HousingType = "private";
