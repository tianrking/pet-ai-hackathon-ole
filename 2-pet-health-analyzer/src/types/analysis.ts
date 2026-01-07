/**
 * 健康狀態
 */
export enum HealthStatus {
  NORMAL = "normal", // 正常
  ATTENTION_NEEDED = "attention_needed", // 需要關注
  URGENT = "urgent", // 緊急
}

/**
 * 嚴重程度
 */
export enum Severity {
  MILD = "mild", // 輕微
  MODERATE = "moderate", // 中等
  SEVERE = "severe", // 嚴重
}

/**
 * 便便顏色分析
 */
export interface ColorAnalysis {
  observed: string;
  normalRange: string;
  concerns: string[];
  score: number; // 0-100
}

/**
 * 便便形狀/硬度分析
 */
export interface ConsistencyAnalysis {
  observed: string;
  bristolScale: number; // 1-7
  assessment: "normal" | "too_soft" | "too_hard";
  score: number;
}

/**
 * 異物檢測
 */
export interface ForeignObject {
  type: string;
  concernLevel: "low" | "medium" | "high";
  description: string;
  detected: boolean;
}

/**
 * 異常檢測
 */
export interface Abnormality {
  finding: string;
  severity: Severity;
  description: string;
  confidence: number; // 0-1
}

/**
 * AI 分析結果
 */
export interface AnalysisResult {
  id: string;
  specimenId: string;
  overallScore: number; // 0-100
  status: HealthStatus;
  confidence: number; // 0-1
  timestamp: Date;
  analysis: {
    color?: ColorAnalysis;
    consistency?: ConsistencyAnalysis;
    foreignObjects: ForeignObject[];
    abnormalities: Abnormality[];
  };
  potentialCauses: string[];
  recommendations: {
    immediateActions: string[];
    dietaryChanges: string[];
    whenToVet: "observe_24h" | "see_within_24h" | "emergency";
    supplements?: string[];
  };
}

/**
 * 分析進度
 */
export interface AnalysisProgress {
  stage: string;
  progress: number; // 0-100
  message: string;
}
