# Poké Battle Hub

全球寶可夢卡牌對戰平台 — 上傳真實卡牌，按語言配對，即時對戰。

## 功能

- **多語言卡牌支援**：繁體中文、簡體中文、日文、英文、韓文
- **語言配對對戰**：只會同使用相同語言卡牌嘅訓練員配對
- **卡牌上傳**：影相或上傳你真實嘅寶可夢卡牌
- **牌組編輯**：從卡冊揀選卡牌組成對戰牌組
- **即時對戰**：透過 WebSocket 同全球訓練員實時對戰

## 技術棧

- Next.js 16 + React 19
- TypeScript
- Tailwind CSS 4
- Socket.io（即時對戰同配對）
- LocalStorage（卡牌同牌組儲存）

## 開始使用

```bash
cd poke-battle-hub
npm install
npm run dev
```

打開 http://localhost:3000

## 使用流程

1. **選擇語言** — 揀選你卡牌嘅語言（決定配對對象）
2. **上傳卡牌** — 影相或上傳你真實嘅卡牌，填寫名稱、HP、招式等資料
3. **組建牌組** — 從卡冊揀至少 3 張寶可夢卡組成牌組
4. **尋找對手** — 進入對戰大廳，系統會配對相同語言嘅訓練員
5. **即時對戰** — 回合制對戰，使用招式攻擊對手

## 語言配對機制

| 語言 | 代碼 | 配對範圍 |
|------|------|----------|
| 繁體中文 | zh-TW | 只配對 zh-TW 訓練員 |
| 簡體中文 | zh-CN | 只配對 zh-CN 訓練員 |
| 日本語 | ja | 只配對 ja 訓練員 |
| English | en | 只配對 en 訓練員 |
| 한국어 | ko | 只配對 ko 訓練員 |

## 項目結構

```
poke-battle-hub/
├── server.ts              # Next.js + Socket.io 伺服器
├── src/
│   ├── app/               # Next.js 頁面
│   ├── components/        # React 組件
│   ├── contexts/          # 狀態管理（App + Socket）
│   ├── lib/               # 對戰邏輯、國際化
│   └── types/             # TypeScript 類型
```
