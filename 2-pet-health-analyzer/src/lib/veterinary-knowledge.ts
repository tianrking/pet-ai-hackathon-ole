/**
 * 獸醫學知識庫
 * 用於提供快速的基礎建議和參考信息
 */

import { BRISTOL_SCALE, STOOL_COLOR_MEANINGS } from "./constants";

/**
 * 根據布里斯托分數獲取建議
 */
export function getBristolScaleRecommendation(score: number) {
  const scale = BRISTOL_SCALE[score as keyof typeof BRISTOL_SCALE];
  if (!scale) return null;

  return {
    name: scale.name,
    description: scale.description,
    concern: scale.concern,
    recommendations: scale.recommendations,
  };
}

/**
 * 根據便便顏色獲取含義
 */
export function getStoolColorMeaning(color: string) {
  return STOOL_COLOR_MEANINGS[color as keyof typeof STOOL_COLOR_MEANINGS] || null;
}

/**
 * 嘔吐物分析指南
 */
export const VOMIT_ANALYSIS_GUIDE = {
  coffee_grounds: {
    meaning: "內出血，消化過的血液",
    urgency: "emergency",
    action: "立即就醫",
    color: "coffee_grounds",
  },
  fresh_blood: {
    meaning: "食道或胃部出血",
    urgency: "urgent",
    action: "立即就醫",
    color: "fresh_blood",
  },
  bile_yellow: {
    meaning: "空胃嘔吐",
    urgency: "low",
    action: "少量多餐",
    color: "yellow",
  },
  white_foam: {
    meaning: "胃酸過多或空胃",
    urgency: "low",
    action: "觀察，調整餵食時間",
    color: "white_foam",
  },
  undigested_food: {
    meaning: "進食過快或消化不良",
    urgency: "low",
    action: "減少餵食量，使用慢食碗",
    color: "undigested_food",
  },
};

/**
 * 皮膚問題常見原因
 */
export const SKIN_CONDITIONS = {
  flea_allergy: {
    name: "跳蚤過敏性皮膚炎",
    symptoms: ["腰部劇烈瘙癢", "紅斑", "脫毛"],
    treatment: "跳蚤預防藥", "止癢藥物",
    urgency: "attention",
  },
  food_allergy: {
    name: "食物過敏",
    symptoms: ["耳部感染", "肢體舔舐", "皮膚紅腫"],
    treatment: "食物排除試驗",
    urgency: "attention",
  },
  hot_spot: {
    name: "濕疹/熱斑",
    symptoms: ["局部紅腫", "滲出液", "疼痛"],
    treatment: "清理傷口", "抗生素", "伊麗莎白圈",
    urgency: "attention",
  },
  ringworm: {
    name: "錢癬（真菌感染）",
    symptoms: ["圓形脫毛", "鱗屑", "紅斑"],
    treatment: "抗真菌藥物",
    urgency: "attention",
  },
};

/**
 * 眼睛分泌物指南
 */
export const EYE_DISCHARGE_GUIDE = {
  clear: {
    meaning: "正常或過敏",
    urgency: "low",
    action: "觀察",
  },
  yellow: {
    meaning: "結膜炎或感染",
    urgency: "attention",
    action: "24小時內就醫",
  },
  green: {
    meaning: "細菌感染",
    urgency: "urgent",
    action: "盡快就醫",
  },
  red: {
    meaning: "可能出血或嚴重感染",
    urgency: "urgent",
    action: "立即就醫",
  },
};

/**
 * 緊急症狀清單
 */
export const EMERGENCY_SYMPTOMS = [
  "大量出血",
  "持續嘔吐或腹瀉超過 24 小時",
  "精神萎靡、食慾廢絕",
  "呼吸困難",
  "口腔蒼白或牙齦發白",
  "體溫異常（過高或過低）",
  "劇烈腹痛",
  "無法站立或行走",
  "意識不清或抽搐",
];

/**
 * 飲食建議數據庫
 */
export const DIETARY_RECOMMENDATIONS = {
  avoid: {
    diarrhea: [
      { name: "高油罐頭", reason: "難以消化，加重腸胃負擔" },
      { name: "牛奶", reason: "多數貓狗乳糖不耐症" },
      { name: "骨頭", reason: "可能刺傷腸道" },
      { name: "辛辣食物", reason: "刺激腸胃" },
    ],
    constipation: [
      { name: "過多肉類", reason: "缺乏纖維" },
      { name: "乾糧", reason: "水分不足" },
    ],
    vomiting: [
      { name: "油膩食物", reason: "難以消化" },
      { name: "過量食物", reason: "胃部負擔過重" },
    ],
  },
  recommend: {
    diarrhea: [
      { name: "白米粥", reason: "易消化，提供碳水化合物" },
      { name: "水煮雞胸肉", reason: "優質蛋白，低脂" },
      { name: "南瓜泥", reason: "含纖維，幫助成形" },
      { name: "無糖優格", reason: "益生菌，幫助腸道" },
    ],
    constipation: [
      { name: "南瓜泥", reason: "高纖維，促進腸蠕動" },
      { name: "水煮青菜", reason: "增加纖維攝取" },
      { name: "充足水分", reason: "軟化糞便" },
    ],
    vomiting: [
      { name: "冰塊", reason: "少量補充水分" },
      { name: "水煮雞胸肉", reason: "易消化蛋白質" },
      { name: "白飯", reason: "易消化碳水化合物" },
    ],
  },
  supplements: {
    diarrhea: ["益生菌", "電解質水"],
    constipation: ["益生菌", "纖維粉"],
    vomiting: ["益生菌", "消化酵素"],
  },
};

/**
 * 獲取飲食建議
 */
export function getDietaryRecommendations(condition: "diarrhea" | "constipation" | "vomiting") {
  return {
    avoid: DIETARY_RECOMMENDATIONS.avoid[condition] || [],
    recommend: DIETARY_RECOMMENDATIONS.recommend[condition] || [],
    supplements: DIETARY_RECOMMENDATIONS.supplements[condition] || [],
  };
}
