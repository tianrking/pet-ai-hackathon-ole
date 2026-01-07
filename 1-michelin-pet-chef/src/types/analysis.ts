// 危險等級類型
export type DangerLevel = 'safe' | 'low' | 'moderate' | 'high' | 'critical';

// 米其林評論類型
export interface MichelinReview {
  dishName: string;
  review: string;
  servingSuggestion: string;
  nutritionalHighlight: string;
  stars: 1 | 2 | 3;
}

// 食物分析結果
export interface FoodAnalysisResult {
  foodName: string;
  isSafe: boolean;
  dangerLevel: DangerLevel;
  confidence: number;

  // 危險信息
  toxicReasons?: string[];
  symptoms?: string[];
  lethalDose?: string;

  // 安全信息
  nutritionalBenefits?: string[];
  portionRecommendation?: string;

  // 米其林評論
  michelinReview?: MichelinReview;

  // AI 生成圖像 URL
  generatedImageUrl?: string;
}

// 分析請求
export interface AnalysisRequest {
  petImage: string;
  foodImage: string;
  petType: 'dog' | 'cat';
}
