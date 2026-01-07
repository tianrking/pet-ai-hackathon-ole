# 寵物健康分析器 - 開發指南

## 🚀 快速開始

### 1. 安裝依賴

```bash
npm install
```

### 2. 配置環境變量

複製 `.env.example` 到 `.env.local`：

```bash
cp .env.example .env.local
```

填入你的 API Keys：

```env
OPENAI_API_KEY=sk-your-key-here
```

### 3. 運行開發服務器

```bash
npm run dev
```

打開 [http://localhost:3000](http://localhost:3000) 查看應用。

## 📁 項目結構

```
2-pet-health-analyzer/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API 路由
│   │   │   └── analyze/       # 分析 API
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 主頁
│   │   └── globals.css        # 全局樣式
│   │
│   ├── components/            # React 組件
│   │   ├── ui/               # shadcn/ui 基礎組件
│   │   ├── Camera/           # 相機和採集相關
│   │   ├── Analysis/         # 分析動畫
│   │   ├── Results/          # 結果展示
│   │   ├── Fun/              # 趣味組件（便便 Emoji）
│   │   └── Recommendations/  # 建議組件
│   │
│   ├── lib/                  # 工具函數和配置
│   │   ├── utils.ts          # 通用工具
│   │   ├── constants.ts      # 常量定義
│   │   ├── prompts.ts        # AI Prompts
│   │   └── veterinary-knowledge.ts  # 獸醫知識庫
│   │
│   ├── stores/               # 狀態管理
│   │   └── appStore.ts       # Zustand 應用狀態
│   │
│   └── types/                # TypeScript 類型定義
│       ├── specimen.ts
│       ├── analysis.ts
│       ├── health.ts
│       └── index.ts
│
├── public/                   # 靜態資源
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🎨 組件說明

### Camera 組件
- **ModeSelector**: 採集模式選擇（便便/嘔吐/皮膚/眼睛）
- **SpecimenCamera**: 照片拍攝和上傳

### Analysis 組件
- **ScannerAnimation**: 掃描動畫效果
- **LoadingScreen**: 加載進度顯示
- **ProcessingIndicator**: 處理階段指示器

### Results 組件
- **HealthDashboard**: 健康診斷報告主儀表板
- **ScoreCard**: 分數卡片
- **MetricChart**: 指標圖表
- **ProblemList**: 問題列表

### Fun 組件
- **PoopEmoji**: 可愛便便角色（趣味化轉化）
- **PersonalityBadge**: 性格標籤
- **MessageBubble**: 消息氣泡

### Recommendations 組件
- **DietaryAdvice**: 飲食建議
- **VetDecision**: 就醫判斷
- **ActionPlan**: 行動計劃
- **VetLocator**: 獸醫地圖

## 🔧 API 接口

### POST /api/analyze

分析標本圖片。

**請求體：**
```json
{
  "imageUrl": "data:image/jpeg;base64,...",
  "specimenType": "poop" | "vomit" | "skin" | "eye"
}
```

**回應：**
```json
{
  "success": true,
  "data": {
    "overall_score": 78,
    "status": "attention_needed",
    "analysis": { ... },
    "recommendations": { ... }
  }
}
```

## 🧠 AI Prompt 系統

Prompt 定義在 `src/lib/prompts.ts` 中，每種標本類型都有專門的 Prompt：

- `poop`: 便便分析
- `vomit`: 嘔吐物分析
- `skin`: 皮膚問題分析
- `eye`: 眼睛分泌物分析

可以根據需要調整 Prompt 以獲得更好的分析效果。

## 📊 狀態管理

使用 Zustand 進行全局狀態管理：

```typescript
const { selectedMode, setCapturedImage, reset } = useAppStore();
```

主要狀態：
- `currentStep`: 當前步驟
- `selectedMode`: 選中的採集模式
- `capturedImage`: 捕獲的圖片
- `analysisResult`: 分析結果
- `poopPersonality`: 便便性格

## 🎯 開發建議

### 添加新的採集模式

1. 在 `src/types/specimen.ts` 添加新的 `SpecimenType`
2. 在 `src/lib/constants.ts` 添加模式配置
3. 在 `src/lib/prompts.ts` 添加對應的 Prompt
4. 更新 UI 組件以支持新模式

### 自定義樣式

所有樣式使用 Tailwind CSS，可以在 `tailwind.config.ts` 中自定義主題。

### 添加新的健康指標

在 `src/lib/veterinary-knowledge.ts` 中添加新的醫學知識和建議。

## 🚀 部署

### Vercel

```bash
vercel deploy
```

### Docker

```bash
docker build -t pet-health-analyzer .
docker run -p 3000:3000 pet-health-analyzer
```

## 📝 注意事項

1. **免責聲明**: 應用必須明確標註不能替代專業獸醫診斷
2. **隱私**: 照片不應永久存儲，或需獲得用戶明確同意
3. **API 安全**: 不要在前端暴露 API Keys
4. **錯誤處理**: 完善的錯誤處理和用戶提示

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

## 📄 許可證

MIT License
