/**
 * 統一導出所有類型定義
 */

export * from "./specimen";
export * from "./analysis";
export * from "./health";

/**
 * 應用全局狀態
 */
export interface AppState {
  currentSpecimen?: {
    id: string;
    type: string;
    imageUrl: string;
  };
  analysisResult?: any;
  isAnalyzing: boolean;
  analysisProgress?: {
    stage: string;
    progress: number;
  };
}

/**
 * API 響應類型
 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

/**
 * 分析請求
 */
export interface AnalyzeRequest {
  imageUrl: string;
  specimenType: string;
  petInfo?: {
    type?: string;
    age?: number;
    weight?: number;
  };
}
