/**
 * 統一導出所有類型定義
 */

export * from "./case";
export * from "./evidence";
export * from "./defense";
export * from "./verdict";

/**
 * API 響應類型
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

/**
 * 分析進度
 */
export interface AnalysisProgress {
  stage:
    | "uploading"
    | "analyzing"
    | "generating_defense"
    | "issuing_verdict"
    | "complete";
  progress: number; // 0-100
  message: string;
}

/**
 * 海報生成選項
 */
export interface PosterOptions {
  includePhoto: boolean;
  includeVerdict: boolean;
  includeTraining: boolean;
  theme: "classic" | "modern" | "playful";
  size: "small" | "medium" | "large";
}