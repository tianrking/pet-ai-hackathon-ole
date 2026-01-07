/**
 * 判決類型
 */
export enum VerdictType {
  GUILTY = "guilty",
  NOT_GUILTY = "not_guilty",
  GUILTY_WITH_PROBATION = "guilty_with_probation",
}

/**
 * 處罰類型
 */
export enum PunishmentType {
  TIME_OUT = "time_out",
  TREATS_REVOKED = "treats_revoked",
  EXTRA_TRAINING = "extra_training",
  COMMUNITY_SERVICE = "community_service",
  GOOD_BEHAVIOR_BOND = "good_behavior_bond",
}

/**
 * 訓練階段
 */
export interface TrainingPhase {
  name: string;
  duration: string;
  days: string; // "Day 1-3"
  tasks: string[];
  goals: string[];
}

/**
 * 訓練計劃
 */
export interface TrainingPlan {
  duration: string; // "14 days"
  phases: TrainingPhase[];
  recommendedMethods: string[];
  successCriteria: string[];
}

/**
 * 判決書
 */
export interface Verdict {
  id: string;
  caseId: string;
  caseNumber: string;
  issuedAt: Date;

  // 判決結果
  verdict: {
    type: VerdictType;
    guilty: boolean;
    reasoning: string;
    mitigatingFactors: string[];
    aggravatingFactors: string[];
  };

  // 處罰
  punishment: {
    type: PunishmentType;
    description: string;
    duration?: string; // "10 minutes", "3 days"
    severity: "light" | "moderate" | "strict";
  };

  // 行為矯正
  behavioralCorrections: {
    rootCause: string;
    immediateActions: string[];
    trainingPlan: TrainingPlan;
    preventionStrategies: string[];
  };

  // 資源
  resources: {
    recommendedReading: string[];
    videoTutorials: string[];
    whenToVet: string;
  };

  // 法官總結
  judgeClosingStatement: string;

  // 元數據
  confidence: number; // 0-100
}