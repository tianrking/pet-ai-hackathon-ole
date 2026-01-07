/**
 * 採集標本類型
 */
export enum SpecimenType {
  POOP = "poop", // 便便
  VOMIT = "vomit", // 嘔吐物
  SKIN = "skin", // 皮膚問題
  EYE = "eye", // 眼睛分泌物
}

/**
 * 採集標本數據
 */
export interface Specimen {
  id: string;
  type: SpecimenType;
  imageUrl: string;
  timestamp: Date;
  petInfo?: {
    name?: string;
    type?: "dog" | "cat" | "other";
    age?: number;
    weight?: number;
  };
  metadata?: {
    location?: string;
    notes?: string;
  };
}

/**
 * 採集模式配置
 */
export interface SpecimenMode {
  type: SpecimenType;
  label: string;
  icon: string;
  description: string;
  emoji: string;
  color: string;
  guidelines: string[];
}

/**
 * 攝影提示
 */
export interface PhotoGuideline {
  icon: string;
  text: string;
}
