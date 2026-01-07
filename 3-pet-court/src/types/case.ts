/**
 * 案件類型枚舉
 */
export enum CaseType {
  CHEWING = "chewing", // 咬壞物品
  SCRATCHING = "scratching", // 抓壞物品
  TRASH_RAIDING = "trash_raiding", // 翻垃圾桶
  URINATION = "urination", // 亂尿尿
  THEFT = "theft", // 偷竊
  ESCAPE = "escape", // 逃跑
  OTHER = "other", // 其他
}

/**
 * 寵物類型
 */
export enum PetSpecies {
  DOG = "dog",
  CAT = "cat",
  OTHER = "other",
}

/**
 * 案件狀態
 */
export enum CaseStatus {
  DRAFT = "draft", // 起草中
  FILED = "filed", // 已立案
  IN_PROGRESS = "in_progress", // 審理中
  AWAITING_VERDICT = "awaiting_verdict", // 等待判決
  COMPLETED = "completed", // 已結案
}

/**
 * 寵物信息
 */
export interface PetInfo {
  name: string;
  species: PetSpecies;
  breed?: string;
  age?: number;
  ageUnit?: "months" | "years";
  weight?: number;
  personality?: string[];
}

/**
 * 案件詳情
 */
export interface Case {
  id: string; // CASE-2024-0307-XXXX
  caseNumber: string; // Human-readable case number
  status: CaseStatus;
  type: CaseType;
  customType?: string; // For "other" type
  pet: PetInfo;
  evidence: Evidence;
  defense?: DefenseArgument;
  verdict?: Verdict;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * 案件類型配置
 */
export interface CaseTypeConfig {
  type: CaseType;
  label: string;
  icon: string;
  emoji: string;
  description: string;
  subcategories: string[];
  color: string;
}

// Import types that will be defined in other files
import { Evidence } from "./evidence";
import { DefenseArgument } from "./defense";
import { Verdict } from "./verdict";