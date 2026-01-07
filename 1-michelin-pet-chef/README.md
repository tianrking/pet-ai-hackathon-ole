# 🍽️ The Michelin Pet Chef
## 不懂就問 AI：能吃嗎？(米其林私廚版)

---

## 📋 項目概述

**Slogan:** *「把「能不能吃」的剛需，包裝成一場優雅的法式晚宴。」*

**一句話介紹:** 一個結合食物安全檢測與生成式 AI 的創意應用，將寵物的乞食時刻轉化為一場優雅的米其林評鑒體驗。

**核心價值:**
- 🔒 **食品安全保障** - 即時識別對寵物有害的食物成分
- ✨ **情緒價值** - 將日常餵食轉化為有趣的互動體驗
- 🎨 **視覺盛宴** - AI 生成優雅的擺盤圖像與文案

---

## 🏆 黑客松奪獎策略

### 為什麼這個項目能贏？

#### 1. 痛點精準 🎯
- **評委共鳴:** 評委也是鏟屎官，非常懂「手裡拿著葡萄不敢喂狗」的恐懼
- **剛需市場:** 每個飼主都面臨過「這個能不能給寵物吃」的困惑
- **健康關注:** 寵物食品安全是全球飼主最關心的議題之一

#### 2. 創意獨特性 🌟
- **反差幽默:** 把「乞食」變成「米其林評鑒」的優雅反差
- **情緒設計:** 從焦慮（有毒嗎？）→ 期待（能吃！）→ 喜悅（優雅呈現）
- **記憶點強:** 米其林主廚風格的 UI 設計令人印象深刻

#### 3. 技術展示力 💻
- **多模態 AI:** 結合視覺識別、文本生成、圖像生成
- **即時反饋:** 快速的食物分析與警報機制
- **生成式創意:** AI 自動生成擺盤建議與美食文案

---

## 🎬 用戶體驗流程

### 第一幕：雙鏡頭拍攝 📸

**界面設計:**
- 左右分屏設計，如同專業相機界面
- 左側：寵物的「渴望臉」實時取景
- 右側：待檢測食物的特寫取景
- 底部：大大的「分析」按鈕，設計成餐鈴樣式

**技術實現:**
```javascript
// 使用 WebRTC API 實現雙鏡頭
// 支援前後鏡頭同時啟動
// 支援從相機膠捲選取兩張照片
```

---

### 第二幕：AI 食安官分析 🔍

#### 危險場景 🚨

**觸發條件:** 識別出以下常見有毒物質
- 洋蔥、大蒜、蔥
- 巧克力、咖啡因
- 葡萄、葡萄乾
- 堅果（夏威夷豆、核桃）
- 木糖醇製品
- 酒精類

**視覺呈現:**
```
┌─────────────────────────────────────┐
│   ⚠️ DANGER ALERT ⚠️               │
│                                     │
│   [劇毒紅色全屏閃爍動畫]            │
│                                     │
│   🔊 警報音效（類似 Geiger 計數器） │
│                                     │
│   「請放下那顆葡萄！」               │
│                                     │
│   毒性分析：                         │
│   • 葡萄含有未知毒素                │
│   • 可能導致急性腎衰竭               │
│   • 致死劑量：每公斤 10-20 顆        │
│                                     │
│   [我知道了，保命要緊]              │
└─────────────────────────────────────┘
```

**警報級別系統:**
- 🔴 **致命級 (CRITICAL)** - 巧克力、洋蔥、葡萄 → 立即紅色全屏警報
- 🟠 **高危級 (HIGH)** - 堅果、酒精 → 橙色警告橫幅
- 🟡 **注意級 (MODERATE)** - 高鹽、高糖 → 黃色提示

#### 安全場景 ✨

**觸發條件:** 識別出安全食材
- 雞胸肉、牛肉、魚肉
- 胡蘿蔔、南瓜、白菜
- 白飯、燕麥（無添加）

**視覺呈現:**
```
┌─────────────────────────────────────┐
│   ✨ MICHELIN APPROVED ✨           │
│                                     │
│   [黑金配色高級過場動畫]            │
│                                     │
│   🎷 爵士樂背景音（溫暖優雅）       │
│                                     │
│   米其林三星評鑒：                   │
│                                     │
│   「今日主廚推薦」                   │
│   預估評分：★★★★★                  │
│                                     │
│   [查看詳情]                         │
└─────────────────────────────────────┘
```

---

### 第三幕：米其林呈現 🎨

#### AI 生成的美食評論

**文案生成風格:**
```
🍽️ 今日主廚特選

食材：優質雞胸肉（無鹽水煮）

主廚評語：
「精選市場當日鮮肉，佐以鏟屎官的手掌餘溫。
口感嫩滑，低脂健康，是毛小孩的米其林三星享受。」
── 米其林美食評論家 AI

營養分析：
📊 蛋白質：31g/100g
📊 脂肪：1.5g/100g
📊 適合份量：約掌心大小

品嚐建議：
🕐 最佳溫度：室溫
🍽️ 擺盤方式：手捧式最佳
💕 主人互動：邊吃邊誇獎效果加倍
```

#### AI 生成擺盤圖像

**使用 Flux/SDXL 生成:**
- 提示詞模板：
```
"A cute [pet_type] wearing a chef's hat and bib napkin,
sitting at an elegantly set dining table with white tablecloth,
in front of them is a beautifully plated [food_item] arranged
like fine French cuisine, warm restaurant lighting, professional
food photography style, depth of field, appetizing presentation"

例如：
"A fluffy golden retriever wearing a chef's hat and white bib napkin,
sitting at an elegantly set dining table with crisp white tablecloth,
in front of him is a beautifully plated steamed chicken breast with
parsley garnish arranged like fine French cuisine, warm golden restaurant
lighting, professional food photography, shallow depth of field"
```

---

## 🛠️ 技術架構

### 前端技術棧

```yaml
Framework: Next.js 14 (App Router)
Styling:
  - Tailwind CSS (主要樣式)
  - Framer Motion (動畫效果)
UI Components:
  - shadcn/ui (基礎組件)
  - Lucide React (圖標)
State Management: Zustand
Camera Access: HTML5 MediaDevices API
Image Processing: Canvas API
```

### 後端技術棧

```yaml
Runtime: Node.js (Edge Runtime for API routes)
API Routes:
  - /api/analyze-food (食物分析)
  - /api/generate-review (文案生成)
  - /api/generate-image (圖像生成)
Database: (可選) Supabase (記錄掃描歷史)
```

### AI 模型選擇

#### 1. 視覺識別 (Vision API)

**選項 A: OpenAI GPT-4o**
```javascript
// 優點：理解力強，可返回詳細分析
const analysis = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [{
    role: "user",
    content: [
      {
        type: "text",
        text: `Analyze this food image for pet safety.
        Return JSON with:
        - food_name (string)
        - is_safe (boolean)
        - danger_level (0-100, 0 = completely safe)
        - toxic_reasons (array of strings, explain why unsafe)
        - nutritional_benefits (array of strings, if safe)
        - portion_recommendation (string)`
      },
      {
        type: "image_url",
        image_url: { url: base64Image }
      }
    ]
  }],
  response_format: { type: "json_object" }
});
```

**選項 B: Claude 3.5 Sonnet**
```javascript
// 優點：更詳細的分析，更好的文本生成
const message = await anthropic.messages.create({
  model: "claude-3-5-sonnet-20241022",
  max_tokens: 1024,
  messages: [{
    role: "user",
    content: [
      {
        type: "image",
        source: {
          type: "base64",
          media_type: "image/jpeg",
          data: base64Image
        }
      },
      {
        type: "text",
        text: "[同上系統提示詞]"
      }
    ]
  }]
});
```

#### 2. 文案生成 (Text Generation)

**米其林評論生成 Prompt:**
```markdown
You are a witty Michelin food critic writing for a pet food app.

Given the safe food item: {food_name} and pet type: {pet_type}

Generate a humorous "fine dining review" that includes:
1. A creative dish name (e.g., "Poulet de Main Maison" for hand-fed chicken)
2. An elegant 2-3 sentence description in the style of a Michelin review
3. Playful "serving suggestions" (e.g., "best served at palm temperature")
4. A nutritional highlight

Tone: Sophisticated yet playful. Use culinary vocabulary.
Style: Like a real Michelin guide but for pet food.

Format as JSON:
{
  "dish_name": "...",
  "review": "...",
  "serving_suggestion": "...",
  "nutritional_highlight": "...",
  "michelin_stars": 1-3
}
```

#### 3. 圖像生成 (Image Generation)

**使用 Replicate (Flux-Schnell):**
```javascript
const generatePlatingImage = async (foodName, petDescription) => {
  const prompt = `A cute ${petDescription} wearing a chef's hat and bib napkin, sitting at an elegantly set dining table with white tablecloth, in front of them is a beautifully plated ${foodName} arranged like fine French cuisine, warm restaurant lighting, professional food photography style, depth of field, appetizing presentation`;

  const output = await replicate.run("black-forest-labs/flux-schnell", {
    input: {
      prompt: prompt,
      aspect_ratio: "1:1",
      output_format: "base64"
    }
  });

  return output;
};
```

---

## 🎨 UI/UX 設計規範

### 色彩系統

```css
/* 危險模式 */
:root {
  --danger-primary: #DC2626;      /* 紅色警報 */
  --danger-secondary: #FEE2E2;    /* 淺紅背景 */
  --danger-accent: #FFD700;       /* 金色警告 */
}

/* 安全模式 */
:root {
  --safe-primary: #1F2937;        /* 深灰黑米其林配色 */
  --safe-secondary: #F3F4F6;      /* 淺灰背景 */
  --safe-accent: #FFD700;         /* 金色強調 */
  --safe-text: #92400E;           /* 金棕色文字 */
}

/* 中性色 */
:root {
  --neutral-900: #111827;
  --neutral-800: #1F2937;
  --neutral-700: #374151;
}
```

### 字體系統

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600&display=swap');

/* 米其林風格標題 */
font-family: 'Playfair Display', serif;

/* 清晰易讀正文 */
font-family: 'Inter', sans-serif;
```

### 動畫設計

**危險警報動畫:**
```typescript
// Framer Motion
const dangerAlert = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20
    }
  },
  pulse: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 0.5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};
```

**米其林動畫:**
```typescript
const michelinEntrance = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      delay: 0.2
    }
  }
};
```

---

## 📁 項目結構

```
1-michelin-pet-chef/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── api/
│   │       ├── analyze-food/route.ts
│   │       ├── generate-review/route.ts
│   │       └── generate-image/route.ts
│   ├── components/
│   │   ├── Camera.tsx              # 雙鏡頭相機組件
│   │   ├── AnalysisLoading.tsx     # 分析動畫
│   │   ├── DangerAlert.tsx         # 危險警告
│   │   ├── MichelinReveal.tsx      # 米其林呈現
│   │   ├── FoodCard.tsx            # 食物資訊卡片
│   │   ├── NutritionChart.tsx      # 營養圖表
│   │   └── PlatingImage.tsx        # AI 生成圖像
│   ├── lib/
│   │   ├── openai.ts              # OpenAI 客戶端
│   │   ├── replicate.ts           # Replicate 客戶端
│   │   └── constants.ts           # 有毒食物數據庫
│   ├── hooks/
│   │   ├── useCamera.ts           # 相機存取邏輯
│   │   ├── useFoodAnalysis.ts     # 食物分析邏輯
│   │   └── useSound.ts            # 音效播放
│   ├── stores/
│   │   └── appStore.ts            # 全局狀態
│   └── types/
│       ├── food.ts                # 食物類型定義
│       └── analysis.ts            # 分析結果類型
├── public/
│   ├── sounds/
│   │   ├── alert.mp3              # 警報音效
│   │   └── jazz.mp3               # 爵士背景音
│   └── icons/
│       ├── michelin-star.svg
│       └── danger.svg
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🚀 快速開始

### 環境設置

```bash
# 1. 安裝依賴
npm install

# 2. 配置環境變量
cp .env.example .env.local

# 編輯 .env.local
OPENAI_API_KEY=sk-xxx
REPLICATE_API_TOKEN=r8_xxx
```

### 本地開發

```bash
npm run dev
```

訪問 http://localhost:3000

### 構建生產版本

```bash
npm run build
npm start
```

---

## 🔐 環境變量配置

```env
# OpenAI API (用於 GPT-4o Vision)
OPENAI_API_KEY=sk-xxx

# Replicate API (用於 Flux 圖像生成)
REPLICATE_API_TOKEN=r8_xxx

# Anthropic API (備選方案)
ANTHROPIC_API_KEY=sk-ant-xxx

# 資料庫 (可選)
SUPABASE_URL=xxx
SUPABASE_ANON_KEY=xxx
```

---

## 📊 有毒食物數據庫

**內建緩存數據（提升速度與降低成本）:**

```typescript
// src/lib/constants.ts
export const TOXIC_FOODS = {
  // 水果類
  grapes: {
    name: "葡萄",
    toxicity: "致命",
    reason: "含有未知毒素，可導致急性腎衰竭",
    lethalDose: "每公斤 10-20 顆"
  },
  raisins: {
    name: "葡萄乾",
    toxicity: "致命",
    reason: "葡萄乾製品，風險同葡萄",
    lethalDose: "每公斤 10-20 克"
  },

  // 堅果類
  macadamia: {
    name: "夏威夷豆",
    toxicity: "高危",
    reason: "導致無力、嘔吐、震顫",
    symptoms: "後肢無力、發燒、關節痛"
  },

  // 蔬菜類
  onion: {
    name: "洋蔥",
    toxicity: "高危",
    reason: "含硫化物，破壞紅血球",
    symptoms: "貓特別敏感，導致貧血"
  },
  garlic: {
    name: "大蒜",
    toxicity: "高危",
    reason: "比洋蔥毒性更強",
    symptoms: "溶血性貧血"
  },

  // 甜食類
  chocolate: {
    name: "巧克力",
    toxicity: "致命",
    reason: "可可鹼，中樞神經刺激",
    lethalDose: "烘焙巧克力 > 牛奶巧克力 > 白巧克力"
  },
  xylitol: {
    name: "木糖醇",
    toxicity: "致命",
    reason: "導致嚴重低血糖和肝衰竭",
    foundIn: "口香糖、糖果、部分牙膏"
  },

  // 其他
  alcohol: {
    name: "酒精",
    toxicity: "致命",
    reason: "肝臟無法代謝",
    symptoms: "嘔吐、昏迷、死亡"
  },
  avocado: {
    name: "牛油果",
    toxicity: "中高",
    reason: "Persin 毒素",
    note: "對貓狗危險，但不致死"
  }
};
```

---

## 🎭 演示腳本 (黑客松 Pitch Script)

### 開場 (30 秒)

> 「各位評委，作為一個鏟屎官，你們有沒有過這種經歷？
>
> （掏出一顆葡萄）
> 你家的狗用那種水汪汪的眼睛看著你，你手上拿著一顆葡萄，心裡想著：這個能不能給牠吃？
>
> （停頓）
> 我們查 Google、問朋友、甚至問 ChatGPT，但等到答案的時候，葡萄已經被你吃完，或者被狗偷吃了。
>
> 今天，我帶來了《米其林寵物廚師》。」

### 實際演示 (2 分鐘)

**場景 1：危險食物識別**
```
1. 打開 App，顯示雙鏡頭界面
2. 左邊對準一隻（預錄的）渴望的狗狗影片
3. 右邊放上一顆葡萄
4. 點擊「米其林評鑒」按鈕
5. 瞬間紅色警報！警報聲！「請放下那顆葡萄！」
6. 全場笑聲
```

**場景 2：安全食物呈現**
```
1. 換成一片雞胸肉
2. 點擊評鑒
3. 優雅的爵士樂響起
4. 畫面變成黑金配色
5. AI 生成評論：「精選當日鮮肉，佐以鏟屎官的手掌餘溫...」
6. 生成一張狗狗戴廚師帽、面前有精緻擺盤的圖片
7. 全場讚嘆
```

### 結尾 (30 秒)

> 「米其林寵物廚師不只是一個 App。
> 它把食品安全檢測，變成了一場優雅的體驗。
> 它讓我們在保護毛小孩的同時，也能享受生活的樂趣。
>
> 因為牠們是我們的家人，值得米其林三星的待遇。
>
> 謝謝大家。」

---

## 📈 未來擴展方向

### 短期 (3 個月)
- [ ] 掃描歷史記錄與個人化推薦
- [ ] 掃描條碼自動識別商品成分
- [ ] 多寵物檔案管理（不同物種、年齡）
- [ ] 社群分享功能（分享我的寵物米其林餐）

### 中期 (6 個月)
- [ ] 與寵物食品品牌合作（推薦安全商品）
- [ ] 營養師諮詢功能（付費諮詢）
- [ ] AR 試吃功能（看到寵物吃進去的樣子）
- [ ] 多語言支援（英文、日文、韓文）

### 長期 (1 年)
- [ ] 硬體整合（智能狗碗）
- [ ] 與寵物醫院數據連接
- [ ] 訂閱制高級功能（詳細營養分析）
- [ ] iOS/Android 原生應用

---

## 🎯 對標產品

| 產品 | 優勢 | 我們的差異化 |
|------|------|-------------|
| Google 圖片搜尋 | 資料多但需翻找 | 即時判斷 + 優雅呈現 |
| PetMD 網站 | 專業資訊 | 視覺化 + 趣味性 |
| 其他 AI 食物 App | 功能導向 | 情緒設計 + 生成式創意 |

---

## 📚 參考資源

### 技術文檔
- [Next.js 14 Documentation](https://nextjs.org/docs)
- [OpenAI Vision API](https://platform.openai.com/docs/guides/vision)
- [Replicate API](https://replicate.com/docs)
- [Framer Motion](https://www.framer.com/motion/)

### 設計參考
- [Michelin Guide 官方網站](https://guide.michelin.com/)
- [Resy 餐訂平台](https://resy.com/) (UI 參考)
- [美食攝影技巧](https://www.foodphotographytips.com/)

### 寵物營養資源
- [ASPCA 有毒食物清單](https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants)
- [Pet Poison Helpline](https://www.petpoisonhelpline.com/)

---

## 👥 團隊角色建議

黑客松建議 2-3 人團隊：

1. **全端工程師**
   - Next.js 架構設計
   - API 開發
   - OpenAI/Replicate 整合

2. **前端/設計師**
   - UI/UX 設計
   - 動畫實作 (Framer Motion)
   - 響應式設計

3. **AI/產品經理 (可兼任)**
   - Prompt Engineering
   - 演示腳本設計
   - 項目管理

---

## 🏅 獎項潛力評估

| 獎項類別 | 潜力評分 | 理由 |
|---------|---------|------|
| **最佳創意獎** | ⭐⭐⭐⭐⭐ | 米其林概念獨特，記憶點強烈 |
| **最佳技術獎** | ⭐⭐⭐⭐ | 多模態 AI 整合完整 |
| **最佳設計獎** | ⭐⭐⭐⭐⭐ | UI 表現力極強，視覺反差有趣 |
| **最佳實用獎** | ⭐⭐⭐ | 解決真實問題，但帶有娛樂性 |
| **最受歡迎獎** | ⭐⭐⭐⭐⭐ | 大眾容易理解，演示效果佳 |

**整體獲獎機率:** ⭐⭐⭐⭐⭐ (極高)

---

## 📝 授權條款

MIT License - 詳見 LICENSE 文件

---

## 🙋 常見問題 (FAQ)

**Q: AI 識別準確度如何？**
A: GPT-4o Vision 在常見食物識別上達到 95%+ 準確率。我們也會內建有毒食物數據庫作為雙重驗證。

**Q: 圖像生成需要多久？**
A: 使用 Flux-Schnell 約 3-5 秒。我們會先顯示文字分析結果，圖像在背景生成。

**Q: 成本如何控制？**
A: 每次分析約 $0.01-0.02 USD。可考慮實施免費額度（如每天 10 次免費）。

**Q: 會不會誤判？**
A: 我們會加上明確的免責聲明：「AI 結果僅供參考，如有疑問請諮詢獸醫。」

---

**Made with ❤️ for all the pet parents out there**

*🐾 Because every fur baby deserves a Michelin-starred meal*
