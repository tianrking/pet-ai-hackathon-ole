/**
 * 破壞程度
 */
export enum DamageLevel {
  MINIMAL = "minimal", // 0-25%
  MODERATE = "moderate", // 26-50%
  SEVERE = "severe", // 51-75%
  CATASTROPHIC = "catastrophic", // 76-100%
}

/**
 * 破壞模式
 */
export enum DestructionPattern {
  BITE_MARKS = "bite_marks",
  SCRATCHES = "scratches",
  TORN_APART = "torn_apart",
  SHREDDED = "shredded",
  SCATTERED = "scattered",
  CHEWED = "chewed",
  STAINS = "stains",
}

/**
 * 動機類型
 */
export enum Motive {
  BOREDOM = "boredom",
  TEETHING = "teething",
  ANXIETY = "anxiety",
  HUNGER = "hunger",
  CURIOSITY = "curiosity",
  PLAYFULNESS = "playfulness",
  REVENGE = "revenge", // Humorous
  ATTENTION_SEEKING = "attention_seeking",
}

/**
 * 證據分析結果
 */
export interface EvidenceAnalysis {
  caseNumber: string;

  // 物品識別
  itemIdentified: {
    name: string; // "slippers", "sofa", etc.
    category: string; // "footwear", "furniture"
    confidence: number; // 0-1
  };

  // 破壞評估
  damageAssessment: {
    level: DamageLevel;
    percentage: number; // 0-100
    patterns: DestructionPattern[];
    affectedAreas: string[]; // ["heel", "toe", "upper"]
  };

  // 嫌疑人分析
  suspectAnalysis: {
    visibleInPhoto: boolean;
    species?: "dog" | "cat" | "unknown";
    estimatedAge?: "puppy" | "adolescent" | "adult" | "senior";
    size?: "small" | "medium" | "large";
    confidence: number;
  };

  // 時間推斷
  timing: {
    estimated: "recent" | "hours_ago" | "unknown";
    confidence: number;
  };

  // 行為分析
  behavioralAnalysis: {
    likelyMotives: Motive[];
    suspectAgeStage: "puppy" | "adolescent" | "adult" | "senior";
    severityCategory: "accident" | "behavioral_issue" | "separation_anxiety";
  };

  // 技術元數據
  confidence: number; // Overall confidence 0-100
  humorousCommentary?: string;
  analyzedAt: Date;
}

/**
 * AR 標記點
 */
export interface ARMarker {
  id: string;
  x: number; // Percentage coordinate
  y: number; // Percentage coordinate
  width: number; // Percentage width
  height: number; // Percentage height
  label: string;
  type: "damage" | "item" | "suspect";
  description: string;
  confidence: number;
}

/**
 * 證據對象
 */
export interface Evidence {
  id: string;
  caseId: string;
  imageUrl: string;
  thumbnailUrl?: string;
  originalFilename: string;
  fileSize: number;
  dimensions: {
    width: number;
    height: number;
  };
  uploadedAt: Date;
  analysis?: EvidenceAnalysis;
  arMarkers?: ARMarker[];
  metadata?: {
    camera?: string;
    location?: string;
    exif?: any;
  };
}