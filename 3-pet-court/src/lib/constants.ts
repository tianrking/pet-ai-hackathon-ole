import { CaseType, CaseTypeConfig, DefenseStyle, DefenseStyleConfig } from "@/types";

/**
 * 案件類型配置
 */
export const CASE_TYPES: CaseTypeConfig[] = [
  {
    type: CaseType.CHEWING,
    label: "咬壞物品",
    icon: "Bone",
    emoji: "🦴",
    description: "鞋子、家具、電器等被咬壞",
    subcategories: ["拖鞋", "家具", "電器", "紙巾", "玩具", "其他"],
    color: "#8B5CF6",
  },
  {
    type: CaseType.SCRATCHING,
    label: "抓壞物品",
    icon: "Scissors",
    emoji: "🐱",
    description: "沙發、窗簾、地毯等被抓壞",
    subcategories: ["沙發", "窗簾", "地毯", "牆壁", "其他"],
    color: "#EC4899",
  },
  {
    type: CaseType.TRASH_RAIDING,
    label: "翻垃圾桶",
    icon: "Trash2",
    emoji: "🗑️",
    description: "垃圾桶被打翻，垃圾散落一地",
    subcategories: ["廚房", "浴室", "客廳", "臥室"],
    color: "#84CC16",
  },
  {
    type: CaseType.URINATION,
    label: "亂尿尿",
    icon: "Droplet",
    emoji: "💦",
    description: "在不該尿的地方尿尿",
    subcategories: ["地毯", "沙發", "床", "牆壁", "其他"],
    color: "#06B6D4",
  },
  {
    type: CaseType.THEFT,
    label: "偷竊物品",
    icon: "Package",
    emoji: "🎾",
    description: "偷走食物、玩具或其他物品",
    subcategories: ["食物", "玩具", "主人物品", "衣物"],
    color: "#F59E0B",
  },
  {
    type: CaseType.ESCAPE,
    label: "逃跑企圖",
    icon: "DoorOpen",
    emoji: "🚪",
    description: "試圖挖洞、爬牆逃跑",
    subcategories: ["挖洞", "爬牆", "開門", "跳籬"],
    color: "#6366F1",
  },
  {
    type: CaseType.OTHER,
    label: "其他犯罪",
    icon: "HelpCircle",
    emoji: "🎭",
    description: "其他不可思議的行為",
    subcategories: [],
    color: "#6B7280",
  },
];

/**
 * 辯護風格配置
 */
export const DEFENSE_STYLES: DefenseStyleConfig[] = [
  {
    style: DefenseStyle.DENIAL,
    label: "無辜否認型",
    icon: "HelpCircle",
    description: "「不是我做的！是貓做的！」",
    example: "堅持否認，找替罪羊",
    voiceStyle: {
      id: "innocent_young",
      name: "Young Male",
      gender: "male",
      age: "young",
      pitch: 1.2,
      rate: 1.1,
      emotion: "apologetic",
    },
    color: "#3B82F6",
  },
  {
    style: DefenseStyle.SCIENTIFIC,
    label: "科學辯護型",
    icon: "GraduationCap",
    description: "「根據犬類行為學第23章...」",
    example: "用科學名詞為行為辯護",
    voiceStyle: {
      id: "professional_middle",
      name: "Professional Male",
      gender: "male",
      age: "middle",
      pitch: 1.0,
      rate: 0.9,
      emotion: "serious",
    },
    color: "#8B5CF6",
  },
  {
    style: DefenseStyle.EMOTIONAL,
    label: "情感勒索型",
    icon: "Heart",
    description: "「我只是太愛主人了...」",
    example: "打感情牌，讓人原諒",
    voiceStyle: {
      id: "emotional_female",
      name: "Emotional Female",
      gender: "female",
      age: "middle",
      pitch: 0.9,
      rate: 0.8,
      emotion: "sad",
    },
    color: "#EC4899",
  },
  {
    style: DefenseStyle.VICTIM_BLAMING,
    label: "受害者有罪論",
    icon: "Gavel",
    description: "「是拖鞋先動手的！」",
    example: "反咬一口，怪罪受害者",
    voiceStyle: {
      id: "confident_young",
      name: "Confident Male",
      gender: "male",
      age: "young",
      pitch: 1.1,
      rate: 1.2,
      emotion: "neutral",
    },
    color: "#F59E0B",
  },
  {
    style: DefenseStyle.MISUNDERSTANDING,
    label: "誤會一場",
    icon: "Smile",
    description: "「我以為那是玩具...」",
    example: "聲稱是誤會，本意是好的",
    voiceStyle: {
      id: "friendly_young",
      name: "Friendly Male",
      gender: "male",
      age: "young",
      pitch: 1.15,
      rate: 1.0,
      emotion: "happy",
    },
    color: "#10B981",
  },
];

/**
 * 應用配置
 */
export const APP_CONFIG = {
  MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
  SUPPORTED_IMAGE_FORMATS: ["image/jpeg", "image/png", "image/webp"],
  MAX_PET_AGE: 30, // years
  MIN_PET_AGE: 0, // months
  DEFAULT_VERDICT_DURATION: 2000, // ms
  TYPING_SPEED: 30, // ms per character
  SCAN_ANIMATION_DURATION: 3000, // ms
  POSTER_WIDTH: 1200,
  POSTER_HEIGHT: 1600,
};

/**
 * 生成唯一案件編號
 */
export function generateCaseNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");

  return `CASE-${year}-${month}${day}-${random}`;
}

/**
 * 生成唯一 ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}