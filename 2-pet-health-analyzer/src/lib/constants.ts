import { SpecimenMode, SpecimenType } from "@/types";

/**
 * 採集模式配置
 */
export const SPECIMEN_MODES: SpecimenMode[] = [
  {
    type: SpecimenType.POOP,
    label: "便便模式",
    icon: "💩",
    description: "分析顏色、形狀、硬度、異物",
    emoji: "💩",
    color: "from-amber-600 to-amber-800",
    guidelines: [
      "確保光線充足",
      "盡量近距離拍攝",
      "包含對比物（如硬幣）",
      "避免陰影遮擋",
    ],
  },
  {
    type: SpecimenType.VOMIT,
    label: "嘔吐物模式",
    icon: "🤮",
    description: "分析顏色、成分、異物",
    emoji: "🤮",
    color: "from-green-600 to-green-800",
    guidelines: [
      "確保光線充足",
      "拍攝整體樣貌",
      "注意顏色變化",
      "記錄嘔吐次數",
    ],
  },
  {
    type: SpecimenType.SKIN,
    label: "皮膚問題模式",
    icon: "🩹",
    description: "分析紅腫、脫毛、皮屑、創傷",
    emoji: "🩹",
    color: "from-rose-600 to-rose-800",
    guidelines: [
      "近距離拍攝患處",
      "包含周圍正常皮膚",
      "避免使用閃光燈",
      "多角度拍攝更好",
    ],
  },
  {
    type: SpecimenType.EYE,
    label: "眼睛分泌物模式",
    icon: "👁️",
    description: "分析分泌物顏色、濃稠度",
    emoji: "👁️",
    color: "from-blue-600 to-blue-800",
    guidelines: [
      "近距離拍攝眼睛",
      "注意分泌物顏色",
      "記錄雙眼情況",
      "避免使用閃光燈",
    ],
  },
];

/**
 * 布里斯托大便分級標準
 */
export const BRISTOL_SCALE = {
  1: {
    name: "硬便",
    description: "堅硬、顆粒狀、難排出",
    concern: "便秘",
    recommendations: ["增加水分", "添加纖維", "運動"],
  },
  2: {
    name: "亞硬便",
    description: "香腸狀但結實",
    concern: "輕微便秘",
    recommendations: ["觀察", "增加水分"],
  },
  3: {
    name: "正常便",
    description: "香腸狀，表面有裂紋",
    concern: "正常",
    recommendations: ["維持現狀"],
  },
  4: {
    name: "理想便",
    description: "香腸狀，光滑柔軟",
    concern: "完美",
    recommendations: ["繼續保持"],
  },
  5: {
    name: "軟便邊緣",
    description: "柔軟斷裂邊緣",
    concern: "輕微腹瀉",
    recommendations: ["觀察", "注意飲食"],
  },
  6: {
    name: "軟便",
    description: "糊狀，無固體塊",
    concern: "腹瀉",
    recommendations: ["注意水分", "清淡飲食"],
  },
  7: {
    name: "液體便",
    description: "完全液體",
    concern: "嚴重腹瀉",
    recommendations: ["注意脫水", "考慮就醫"],
  },
};

/**
 * 便便顏色含義
 */
export const STOOL_COLOR_MEANINGS = {
  chocolate_brown: {
    status: "normal",
    meaning: "健康便便顏色",
    emoji: "🟤",
  },
  black: {
    status: "urgent",
    meaning: "可能胃出血，立即就醫",
    emoji: "⚫",
  },
  red_streaks: {
    status: "urgent",
    meaning: "腸道出血，立即就醫",
    emoji: "🔴",
  },
  yellow: {
    status: "attention",
    meaning: "脂肪吸收不良或過快通過",
    emoji: "🟡",
  },
  grey: {
    status: "urgent",
    meaning: "肝胰問題，立即就醫",
    emoji: "⚪",
  },
  green: {
    status: "attention",
    meaning: "膽汁過多或通過太快",
    emoji: "🟢",
  },
};

/**
 * 便便性格配置
 */
export const POOP_PERSONALITIES = {
  cheerful: {
    emoji: "💩😊",
    mood: "happy",
    messages: [
      "主人！今天表現完美！",
      "我是健康的便便！",
      "繼續保持這個狀態！",
    ],
    accessories: ["🎀", "⭐"],
  },
  embarrassed: {
    emoji: "💩😳",
    mood: "embarrassed",
    messages: [
      "主人，我不是故意吃塑膠袋的...",
      "有點尷尬...",
      "下次我會注意的！",
    ],
    accessories: ["💦"],
  },
  grumpy: {
    emoji: "💩😤",
    mood: "angry",
    messages: [
      "我就是不想出來！怎樣！",
      "便秘超級痛苦的！",
      "給我更多纖維！",
    ],
    accessories: ["💢"],
  },
  sad: {
    emoji: "💩😢",
    mood: "sad",
    messages: [
      "主人，我好痛，快幫幫我...",
      "血是怎麼回事？",
      "我好像有點不對勁...",
    ],
    accessories: ["💧"],
  },
  worried: {
    emoji: "💩😰",
    mood: "worried",
    messages: [
      "主人...我控制不住自己...",
      "是不是吃錯什麼了？",
      "肚子怪怪的...",
    ],
    accessories: ["❓"],
  },
};

/**
 * 動畫持續時間
 */
export const ANIMATION_DURATION = {
  fast: 300,
  normal: 500,
  slow: 800,
  extraSlow: 1200,
};

/**
 * 分析階段
 */
export const ANALYSIS_STAGES = [
  { id: 1, message: "正在分析顏色組成...", duration: 800 },
  { id: 2, message: "正在檢測異常物質...", duration: 1000 },
  { id: 3, message: "正在比對醫學資料庫...", duration: 1200 },
  { id: 4, message: "正在生成診斷報告...", duration: 600 },
];
