// =====================================================
// PET CSI SCANNER - 類型定義
// 定義整個應用程式使用的 TypeScript 介面和類型
// =====================================================

// -----------------------------------------------------
// 寵物相關類型
// -----------------------------------------------------

/**
 * 寵物類型枚舉
 */
export enum PetType {
  DOG = 'dog',
  CAT = 'cat',
}

/**
 * 寵物年齡類別
 */
export enum PetAge {
  PUPPY = 'puppy',      // 幼犬 (0-1歲)
  KITTEN = 'kitten',    // 幼貓 (0-1歲)
  ADULT = 'adult',      // 成年 (1-7歲)
  SENIOR = 'senior',    // 老年 (7歲+)
}

/**
 * 犯罪前科等級
 */
export enum CriminalHistory {
  FIRST_TIME = 'first_time_offender',    // 初犯
  REPEAT = 'repeat_offender',            // 累犯
  SERIAL = 'serial_chaos_creator',       // 連環破壞者
}

/**
 * 寵物檔案介面
 * 用於建立「嫌疑人」的基本資料
 */
export interface PetProfile {
  id: string;
  type: PetType;
  age: PetAge;
  criminalHistory: CriminalHistory;
  name?: string;               // 可選：寵物名字
  avatar?: string;             // 可選：寵物頭像 URL
}

// -----------------------------------------------------
// 掃描與分析相關類型
// -----------------------------------------------------

/**
 * 坐標系統 (使用百分比，適應不同圖片尺寸)
 */
export interface Coordinates {
  x: number;    // 0-100，從左到右
  y: number;    // 0-100，從上到下
}

/**
 * 區域框 (用於標記物品範圍)
 */
export interface BoundingBox extends Coordinates {
  width: number;   // 0-100
  height: number;  // 0-100
}

/**
 * 危險等級
 */
export enum DangerLevel {
  LOW = 0,
  MEDIUM = 50,
  HIGH = 75,
  CRITICAL = 90,
}

/**
 * 風險等級 (用於整體評估)
 */
export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

/**
 * 緊急程度
 */
export enum Urgency {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

/**
 * 單一風險物品 (危險源)
 * 這是 AI 掃描識別出的每個潛在危險物品
 */
export interface Hazard {
  id: string;                     // 唯一識別碼
  itemName: string;               // 物品名稱 (如 "玻璃水杯")
  dangerLevel: number;            // 危險程度 (0-100)
  coordinates: Coordinates;       // 在圖片中的位置
  boundingBox?: BoundingBox;      // 可選：更精確的範圍框
  locationDescription: string;    // 位置描述 (如 "桌邊緣")
  petMotivation: string;          // 寵物為什麼會目標它 (幽默描述)
  destructionPrediction: string;  // 預測會發生什麼
  estimatedCost: string;          // 預計損失金額
  fixInstructions: string[];      // 防禦方案清單
  urgency: Urgency;               // 處理緊急度
  isResolved: boolean;            // 是否已處理
}

/**
 * 掃描摘要
 * AI 分析完成後的整體評估
 */
export interface ScanSummary {
  totalHazardsFound: number;      // 發現的風險總數
  overallRiskLevel: RiskLevel;    // 整體風險等級
  estimatedDamageCost: string;    // 預計總損失
  confidenceScore: number;        // AI 分析信心分數 (0-100)
  processingTime: number;         // 處理時間 (毫秒)
}

/**
 * 快速修復建議
 * 高 ROI 的簡單修復方案
 */
export interface QuickWin {
  id: string;
  title: string;
  description: string;
  impact: string;                 // 預防的損失
  effort: 'easy' | 'medium' | 'hard';
}

// -----------------------------------------------------
// 完整分析結果
// -----------------------------------------------------

/**
 * 場景分析結果
 * API 返回的完整資料結構
 */
export interface SceneAnalysis {
  id: string;                     // 分析 ID
  timestamp: number;              // 時間戳
  imageUrl: string;               // 原始圖片 URL
  petProfile: PetProfile;         // 使用的寵物檔案

  scanSummary: ScanSummary;       // 掃描摘要
  hazards: Hazard[];              // 所有風險物品
  quickWins: QuickWin[];          // 快速修復建議

  // 分析元數據
  metadata: {
    modelVersion: string;         // AI 模型版本
    apiResponseTime: number;      // API 響應時間
    imageDimensions?: {
      width: number;
      height: number;
    };
  };
}

// -----------------------------------------------------
// UI 狀態相關類型
// -----------------------------------------------------

/**
 * 應用程式的主要狀態
 * 用於 Zustand store
 */
export interface AppState {
  // 當前階段
  currentStage: AppStage;

  // 寵物檔案
  petProfile: PetProfile | null;

  // 掃描相關
  uploadedImage: string | null;   // Base64 或 URL
  analysisResult: SceneAnalysis | null;
  selectedHazardId: string | null;

  // UI 狀態
  isAnalyzing: boolean;
  isGeneratingPrediction: boolean;
  showCertificate: boolean;

  // 動作方法
  setStage: (stage: AppStage) => void;
  setPetProfile: (profile: PetProfile) => void;
  setUploadedImage: (image: string) => void;
  setAnalysisResult: (result: SceneAnalysis) => void;
  selectHazard: (id: string | null) => void;
  setIsAnalyzing: (isAnalyzing: boolean) => void;
  setIsGeneratingPrediction: (isGenerating: boolean) => void;
  setShowCertificate: (show: boolean) => void;
  reset: () => void;
}

/**
 * 應用程式階段
 * 對應用戶體驗流程的五個幕
 */
export enum AppStage {
  BRIEFING = 'briefing',          // 第一幕：任務簡報
  SCANNING = 'scanning',          // 第二幕：現場掃描
  ANALYZING = 'analyzing',        // 第三幕：AI 分析
  RESULTS = 'results',            // 第四幕：犯罪模擬
  DEFENSE = 'defense',            // 第五幕：一鍵防禦
}

// -----------------------------------------------------
// API 相關類型
// -----------------------------------------------------

/**
 * 場景分析 API 請求
 */
export interface AnalyzeSceneRequest {
  imageUrl: string;
  petProfile: PetProfile;
}

/**
 * 場景分析 API 響應 (成功)
 */
export interface AnalyzeSceneResponse {
  success: true;
  data: SceneAnalysis;
}

/**
 * API 錯誤響應
 */
export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

/**
 * 犯罪預測圖生成請求
 */
export interface GeneratePredictionRequest {
  hazardId: string;
  sceneAnalysisId: string;
  petType: PetType;
}

/**
 * 犯罪預測圖生成響應
 */
export interface GeneratePredictionResponse {
  success: true;
  data: {
    predictionImageUrl: string;
    description: string;
  };
}

// -----------------------------------------------------
// 工具類型
// -----------------------------------------------------

/**
 * 帶有類型的 CSS 樣式物件
 */
export interface CSSProperties extends React.CSSProperties {
  // 可以擴展額外的 CSS 屬性
}

/**
 * 動畫變體 (用於 Framer Motion)
 */
export interface AnimationVariants {
  initial: unknown;
  animate: unknown;
  exit?: unknown;
  transition?: unknown;
}

/**
 * 防禦清單項目
 */
export interface DefenseItem {
  hazardId: string;
  description: string;
  isCompleted: boolean;
  completedAt?: number;
}

/**
 * 安全認證
 */
export interface SafeCertificate {
  id: string;
  date: number;
  scanId: string;
  totalHazardsResolved: number;
  riskLevelAchieved: RiskLevel;
  estimatedSavings: string;
  certificationNumber: string;
}
