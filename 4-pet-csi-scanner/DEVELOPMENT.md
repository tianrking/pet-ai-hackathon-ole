# Pet CSI Scanner - 開發文檔

## 🚀 快速開始

### 環境要求
- Node.js 18+
- npm 或 yarn

### 安裝與運行

```bash
# 安裝依賴
npm install

# 配置環境變量
cp .env.example .env.local
# 編輯 .env.local 添加你的 API keys

# 開發模式
npm run dev

# 生產構建
npm run build

# 啟動生產服務器
npm start
```

### 環境變量配置

在 `.env.local` 文件中配置：

```bash
# OpenAI API Key (用於 GPT-4o Vision 場景分析)
OPENAI_API_KEY=your_openai_api_key_here

# Replicate API Key (用於圖片生成 - 可選)
REPLICATE_API_KEY=your_replicate_api_key_here
```

## 📁 項目結構

```
4-pet-csi-scanner/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # 根布局
│   │   ├── page.tsx              # 主頁面
│   │   └── api/                  # API 路由
│   │       ├── analyze-scene/    # 場景分析 API
│   │       └── generate-prediction/ # 圖片生成 API
│   │
│   ├── components/               # React 組件
│   │   ├── Briefing/             # 任務簡報組件
│   │   ├── Scanner/              # 掃描組件
│   │   ├── Analysis/             # 分析組件
│   │   ├── Results/              # 結果展示組件
│   │   ├── Defense/              # 防禦方案組件
│   │   └── Shared/               # 共享組件
│   │       ├── CyberButton.tsx   # 賽博風格按鈕
│   │       ├── HUDFrame.tsx      # HUD 框架
│   │       ├── NeonText.tsx      # 霓虹文字
│   │       └── index.ts          # 導出
│   │
│   ├── lib/                      # 工具函數
│   │   ├── utils.ts              # 通用工具
│   │   └── prompts.ts            # AI 提示詞
│   │
│   ├── stores/                   # 狀態管理
│   │   └── csiStore.ts           # Zustand store
│   │
│   ├── types/                    # TypeScript 類型
│   │   └── index.ts              # 類型定義
│   │
│   └── styles/                   # 全局樣式
│       └── globals.css           # CSS 樣式
│
├── public/                       # 靜態資源
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🎨 UI/UX 設計系統

### 色彩系統

```css
/* CSI 特工風格配色 */
--neon-green: #00FF41        /* 雷達掃描綠 */
--alert-red: #FF0033         /* 警報紅 */
--hud-blue: #00BFFF          /* HUD 藍 */
--cyber-black: #0A0A0A       /* 背景黑 */
--neon-yellow: #FFFF00       /* 高亮黃 */

/* 危險等級顏色 */
--risk-low: #10B981          /* 綠色 */
--risk-medium: #F59E0B       /* 橙色 */
--risk-high: #EF4444         /* 紅色 */
--risk-critical: #DC2626     /* 深紅 */
```

### 字體

- **Share Tech Mono**: HUD 數據顯示
- **Orbitron**: 標題與重要文字

### 組件使用示例

```tsx
// 賽博風格按鈕
import { CyberButton } from '@/components/Shared';

<CyberButton variant="primary" size="lg" onClick={handleClick}>
  開始掃描
</CyberButton>

// HUD 框架
import { HUDFrame } from '@/components/Shared';

<HUDFrame variant="success" title="成功" size="lg">
  <p>內容</p>
</HUDFrame>

// 霓虹文字
import { NeonText, NeonHeading } from '@/components/Shared';

<NeonText color="blue" intensity="high">
  PET CSI SCANNER
</NeonText>

<NeonHeading level={1} color="green">
  標題
</NeonHeading>
```

## 🔧 狀態管理

使用 Zustand 進行全局狀態管理：

```tsx
import { useCSIStore } from '@/stores/csiStore';

function MyComponent() {
  const { currentStage, setStage, petProfile } = useCSIStore();

  return (
    <button onClick={() => setStage(AppStage.SCANNING)}>
      當前階段: {currentStage}
    </button>
  );
}
```

### 主要狀態

- `currentStage`: 當前應用階段
- `petProfile`: 寵物檔案
- `uploadedImage`: 上傳的圖片
- `analysisResult`: AI 分析結果
- `selectedHazardId`: 選中的風險物品 ID

## 🌐 API 接口

### 場景分析 API

**POST** `/api/analyze-scene`

請求體：
```json
{
  "imageUrl": "data:image/jpeg;base64,...",
  "petProfile": {
    "type": "dog",
    "age": "adult",
    "criminalHistory": "repeat_offender"
  }
}
```

響應：
```json
{
  "success": true,
  "data": {
    "id": "analysis-123",
    "hazards": [
      {
        "id": "hazard-1",
        "itemName": "充電數據線",
        "dangerLevel": 88,
        "coordinates": { "x": 30, "y": 40 },
        "locationDescription": "垂掛在桌邊",
        "petMotivation": "對狗狗來說像美味的意大利麵",
        "destructionPrediction": "數據線會被咬斷",
        "estimatedCost": "$60",
        "fixInstructions": ["收納到盒子", "使用保護套"],
        "urgency": "high"
      }
    ],
    "scanSummary": {
      "totalHazardsFound": 3,
      "overallRiskLevel": "HIGH",
      "estimatedDamageCost": "$325+"
    }
  }
}
```

### 圖片生成 API

**POST** `/api/generate-prediction`

請求體：
```json
{
  "hazardId": "hazard-1",
  "sceneAnalysisId": "analysis-123",
  "petType": "dog"
}
```

## 🎯 應用階段流程

1. **BRIEFING** - 任務簡報
   - 建立寵物檔案
   - 選擇寵物類型、年齡、前科

2. **SCANNING** - 現場掃描
   - 拍攝或上傳房間照片
   - 攝影提示

3. **ANALYZING** - AI 分析
   - 掃描動畫
   - 處理進度

4. **RESULTS** - 結果展示
   - 風險地圖（AR 標記）
   - 案件檔案詳情
   - 犯罪預測圖

5. **DEFENSE** - 防禦方案
   - 防禦清單
   - 進度追蹤
   - 安全認證

## 🧪 測試

### 開發模式

項目包含模擬數據支持，無需 API keys 即可測試：

```tsx
// 在開發環境中，API 會自動返回模擬數據
// 只要不配置 OPENAI_API_KEY 即可
```

### 測試不同場景

```tsx
// 測試狗狗模式
const dogProfile = createDefaultProfile(PetType.DOG);

// 測試貓咪模式
const catProfile = createDefaultProfile(PetType.CAT);

// 測試連環破壞者
const serialOffender = createDefaultProfile(
  PetType.DOG,
  PetAge.PUPPY,
  CriminalHistory.SERIAL
);
```

## 📝 代碼規範

### TypeScript

- 使用嚴格模式
- 所有函數參數需要類型註解
- 使用 `interface` 定義數據結構
- 使用 `type` 定義聯合類型

### 組件規範

```tsx
'use client'; // 客戶端組件必須添加

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface MyComponentProps {
  title: string;
  variant?: 'primary' | 'secondary';
}

export function MyComponent({ title, variant = 'primary' }: MyComponentProps) {
  // 組件邏輯

  return (
    <div className={cn("base-class", variant === "primary" && "primary-class")}>
      {title}
    </div>
  );
}
```

### 樣式規範

- 優先使用 Tailwind CSS 類別
- 複雜樣式使用 CSS 模塊
- 動畫定義在 `globals.css` 中

## 🐛 常見問題

### 構建錯誤

```bash
# 清理緩存
rm -rf .next node_modules
npm install
npm run build
```

### 類型錯誤

確保導入正確的類型：
```tsx
import type { Hazard, RiskLevel, AppStage } from '@/types';
```

### API 調用失敗

檢查環境變量是否正確配置：
```bash
echo $OPENAI_API_KEY
```

## 🚀 部署

### Vercel

```bash
# 安裝 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

## 📚 相關資源

- [Next.js 文檔](https://nextjs.org/docs)
- [Tailwind CSS 文檔](https://tailwindcss.com/docs)
- [Zustand 文檔](https://zustand-demo.pmnd.rs/)
- [OpenAI API 文檔](https://platform.openai.com/docs)
- [Replicate API 文檔](https://replicate.com/docs)

## 📄 許可證

MIT License
