import type { FoodAnalysisResult } from './analysis';

// 應用狀態類型
export interface AppState {
  petImage: string | null;
  foodImage: string | null;
  analysisResult: FoodAnalysisResult | null;
  currentStep: 'capture' | 'analyzing' | 'result';
  petType: 'dog' | 'cat';
  isAnalyzing: boolean;
}

// 圖片捕獲類型
export interface ImageCapture {
  dataUrl: string;
  timestamp: number;
}
