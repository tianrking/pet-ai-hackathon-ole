import { AnalysisResult } from "./analysis";

/**
 * 便便性格類型
 */
export enum PoopPersonality {
  CHEERFUL = "cheerful", // 開朗型
  EMBARRASSED = "embarrassed", // 尷尬型
  GRUMPY = "grumpy", // 固執型
  SAD = "sad", // 受傷型
  WORRIED = "worried", // 擔心型
}

/**
 * 便便角色
 */
export interface PoopCharacter {
  personality: PoopPersonality;
  emoji: string;
  message: string;
  mood: "happy" | "sad" | "worried" | "angry" | "embarrassed";
  accessories?: string[];
}

/**
 * 健康報告
 */
export interface HealthReport {
  id: string;
  analysisResult: AnalysisResult;
  character: PoopCharacter;
  detailedAnalysis: {
    colorAnalysis: string;
    shapeAnalysis: string;
    consistencyAnalysis: string;
    abnormalFindings: string[];
  };
  actionPlan: {
    dietary: {
      avoid: string[];
      recommend: string[];
      supplements?: string[];
    };
    monitoring: string[];
    vetRecommendation: {
      level: "observe" | "schedule" | "urgent";
      timeframe?: string;
      reason: string;
    };
  };
}

/**
 * 飲食建議
 */
export interface DietaryAdvice {
  category: "avoid" | "recommend" | "supplement";
  items: FoodItem[];
}

/**
 * 食物項目
 */
export interface FoodItem {
  name: string;
  reason: string;
  alternatives?: string[];
}

/**
 * 獸醫建議
 */
export interface VetRecommendation {
  urgency: "observe" | "within_24h" | "immediate";
  reason: string;
  symptoms?: string[];
  action: string;
}

/**
 * 健康指標
 */
export interface HealthMetric {
  name: string;
  value: number;
  max: number;
  status: "good" | "fair" | "poor";
  icon: string;
}

/**
 * 掃描歷史記錄
 */
export interface ScanHistory {
  id: string;
  date: Date;
  specimenType: string;
  score: number;
  status: string;
  thumbnail?: string;
}
