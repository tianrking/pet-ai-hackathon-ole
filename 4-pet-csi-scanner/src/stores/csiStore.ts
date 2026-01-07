// =====================================================
// PET CSI SCANNER - 全局狀態管理
// 使用 Zustand 進行狀態管理
// =====================================================

import { create } from 'zustand';
import {
  type AppState,
  type PetProfile,
  type SceneAnalysis,
  type Hazard,
  type DefenseItem,
  type SafeCertificate,
  AppStage,
  PetType,
  PetAge,
  CriminalHistory,
  RiskLevel,
} from '@/types';

/**
 * Pet CSI Store
 * 管理整個應用的狀態
 */
export const useCSIStore = create<AppState>((set) => ({
  // ========== 初始狀態 ==========
  currentStage: AppStage.BRIEFING,
  petProfile: null,
  uploadedImage: null,
  analysisResult: null,
  selectedHazardId: null,
  isAnalyzing: false,
  isGeneratingPrediction: false,
  showCertificate: false,

  // ========== Actions ==========

  /**
   * 切換應用階段
   */
  setStage: (stage: AppStage) => {
    set({ currentStage: stage });
  },

  /**
   * 設置寵物檔案
   */
  setPetProfile: (profile: PetProfile) => {
    set({ petProfile: profile });
  },

  /**
   * 設置上傳的圖片
   */
  setUploadedImage: (image: string) => {
    set({ uploadedImage: image });
  },

  /**
   * 設置分析結果
   */
  setAnalysisResult: (result: SceneAnalysis) => {
    set({ analysisResult: result });
  },

  /**
   * 選中/取消選中風險物品
   */
  selectHazard: (id: string | null) => {
    set({ selectedHazardId: id });
  },

  /**
   * 設置分析中狀態
   */
  setIsAnalyzing: (isAnalyzing: boolean) => {
    set({ isAnalyzing });
  },

  /**
   * 設置生成預測圖中狀態
   */
  setIsGeneratingPrediction: (isGenerating: boolean) => {
    set({ isGeneratingPrediction: isGenerating });
  },

  /**
   * 設置顯示認證狀態
   */
  setShowCertificate: (show: boolean) => {
    set({ showCertificate: show });
  },

  /**
   * 重置所有狀態
   */
  reset: () => {
    set({
      currentStage: AppStage.BRIEFING,
      petProfile: null,
      uploadedImage: null,
      analysisResult: null,
      selectedHazardId: null,
      isAnalyzing: false,
      isGeneratingPrediction: false,
      showCertificate: false,
    });
  },
}));

// -----------------------------------------------------
// 選擇器 (Selectors) - 用於從 store 中提取特定數據
// -----------------------------------------------------

/**
 * 獲取當前選中的風險物品
 */
export const useSelectedHazard = (): Hazard | undefined => {
  const analysisResult = useCSIStore((state) => state.analysisResult);
  const selectedHazardId = useCSIStore((state) => state.selectedHazardId);

  return analysisResult?.hazards.find((h) => h.id === selectedHazardId);
};

/**
 * 獲取未解決的風險物品
 */
export const useUnresolvedHazards = (): Hazard[] => {
  const analysisResult = useCSIStore((state) => state.analysisResult);
  return analysisResult?.hazards.filter((h) => !h.isResolved) || [];
};

/**
 * 獲取已解決的風險物品
 */
export const useResolvedHazards = (): Hazard[] => {
  const analysisResult = useCSIStore((state) => state.analysisResult);
  return analysisResult?.hazards.filter((h) => h.isResolved) || [];
};

/**
 * 獲取統計數據
 */
export const useScanStats = () => {
  const analysisResult = useCSIStore((state) => state.analysisResult);
  const unresolved = useUnresolvedHazards();
  const resolved = useResolvedHazards();

  return {
    total: analysisResult?.hazards.length || 0,
    resolved: resolved.length,
    unresolved: unresolved.length,
    allResolved: unresolved.length === 0 && analysisResult?.hazards.length !== 0,
  };
};

// -----------------------------------------------------
// 輔助函數
// -----------------------------------------------------

/**
 * 標記風險物品為已解決
 */
export const markHazardResolved = (hazardId: string) => {
  const analysisResult = useCSIStore.getState().analysisResult;
  if (!analysisResult) return;

  const updatedHazards = analysisResult.hazards.map((h) =>
    h.id === hazardId ? { ...h, isResolved: true } : h
  );

  useCSIStore.setState({
    analysisResult: {
      ...analysisResult,
      hazards: updatedHazards,
    },
  });
};

/**
 * 創建默認寵物檔案
 */
export const createDefaultProfile = (
  type: PetType,
  age: PetAge = PetAge.ADULT,
  criminalHistory: CriminalHistory = CriminalHistory.FIRST_TIME
): PetProfile => ({
  id: `pet-${Date.now()}`,
  type,
  age,
  criminalHistory,
});

/**
 * 檢查是否可以進入下一階段
 */
export const canProceedToStage = (stage: AppStage): boolean => {
  const currentState = useCSIStore.getState();

  switch (stage) {
    case AppStage.BRIEFING:
      return true;
    case AppStage.SCANNING:
      return !!currentState.petProfile;
    case AppStage.ANALYZING:
      return !!currentState.uploadedImage;
    case AppStage.RESULTS:
      return !!currentState.analysisResult;
    case AppStage.DEFENSE:
      return !!currentState.analysisResult;
    default:
      return false;
  }
};

/**
 * 計算當前風險等級（基於未解決的風險）
 * 注意：這個函數不能直接使用 hooks，需要傳入 hazards 參數
 */
export const calculateCurrentRiskLevel = (hazards: Hazard[]): RiskLevel => {
  const unresolved = hazards.filter(h => !h.isResolved);

  if (unresolved.length === 0) return RiskLevel.LOW;

  const avgDangerLevel =
    unresolved.reduce((sum, h) => sum + h.dangerLevel, 0) / unresolved.length;

  if (avgDangerLevel >= 90) return RiskLevel.CRITICAL;
  if (avgDangerLevel >= 75) return RiskLevel.HIGH;
  if (avgDangerLevel >= 50) return RiskLevel.MEDIUM;
  return RiskLevel.LOW;
};

/**
 * 生成安全認證
 * 注意：這個函數不能直接使用 hooks，需要從 store 獲取數據
 */
export const generateCertificate = (): SafeCertificate | null => {
  const state = useCSIStore.getState();
  const analysisResult = state.analysisResult;

  if (!analysisResult) return null;

  const hazards = analysisResult.hazards;
  const resolved = hazards.filter(h => h.isResolved);
  const total = hazards.length;

  if (total === 0) return null;

  return {
    id: `cert-${Date.now()}`,
    date: Date.now(),
    scanId: analysisResult.id,
    totalHazardsResolved: resolved.length,
    riskLevelAchieved: calculateCurrentRiskLevel(hazards),
    estimatedSavings: analysisResult.scanSummary.estimatedDamageCost,
    certificationNumber: `SAFE-${new Date().getFullYear()}-${String(
      Math.floor(Math.random() * 10000)
    ).padStart(4, '0')}`,
  };
};
