# 居設計 HK Home Planner

幫助香港新業主按實際屋苑單位尺寸規劃家居設計的 Web App。零室內設計經驗都搞得掂。

## 功能

- **香港屋苑資料庫** — 收錄太古城、海怡半島、日出康城、啟德、沙田第一城等屋苑的實際單位尺寸
- **2D 平面規劃** — 按毫米精度的平面圖，顯示每個房間的實際長闊
- **家具拖放** — 18 款常見家具（梳化、床、衣櫃、飯枱等），按標準尺寸擺放
- **設計指南** — 5 步新手引導，提供香港細單位裝修貼士
- **碰撞檢測** — 自動提示家具是否超出房間範圍

## 快速開始

```bash
cd hk-home-planner
npm install
npm run dev
```

打開 [http://localhost:3000](http://localhost:3000) 即可使用。

## 技術棧

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- SVG 平面圖渲染

## 資料結構

```
src/
├── data/
│   ├── estates.ts      # 屋苑及單位尺寸資料
│   └── furniture.ts    # 家具目錄及設計指南
├── types/
│   └── index.ts        # TypeScript 類型定義
├── components/
│   ├── PlannerApp.tsx       # 主應用邏輯
│   ├── FloorPlanCanvas.tsx  # SVG 平面圖
│   ├── EstateSelector.tsx   # 屋苑選擇器
│   ├── FurniturePanel.tsx   # 家具面板
│   └── DesignGuide.tsx      # 設計指南
└── lib/
    └── utils.ts        # 尺寸轉換及碰撞檢測
```

## 未來計劃

- [ ] 用戶提交屋苑尺寸（眾包資料收集）
- [ ] 3D 預覽效果
- [ ] 風格模板（日式、北歐、工業風等）
- [ ] 裝修預算估算
- [ ] 分享設計方案
- [ ] 更多屋苑資料

## 免責聲明

屋苑尺寸資料僅供參考，實際尺寸請以物業合約及現場量度為準。
