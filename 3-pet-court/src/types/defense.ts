/**
 * 辯護風格
 */
export enum DefenseStyle {
  DENIAL = "denial", // "It wasn't me"
  SCIENTIFIC = "scientific", // "Scientific justification"
  EMOTIONAL = "emotional", // "Emotional appeal"
  VICTIM_BLAMING = "victim_blaming", // "Victim deserved it"
  MISUNDERSTANDING = "misunderstanding", // "Misunderstanding"
}

/**
 * 語音風格
 */
export interface VoiceStyle {
  id: string;
  name: string;
  gender: "male" | "female" | "neutral";
  age: "young" | "middle" | "older";
  pitch: number; // 0.5 - 2.0
  rate: number; // 0.5 - 2.0
  emotion: "neutral" | "happy" | "sad" | "serious" | "apologetic";
}

/**
 * 辯護論點
 */
export interface DefenseArgument {
  id: string;
  caseId: string;

  // 風格
  style: DefenseStyle;
  voiceStyle: VoiceStyle;

  // 內容
  openingStatement: string;
  mainArguments: string[];
  closingStatement: string;

  // 元數據
  humorLevel: "low" | "medium" | "high";
  estimatedDuration: number; // Seconds
  generatedAt: Date;

  // TTS
  audioUrl?: string;
  audioDuration?: number;
}

/**
 * 辯護風格配置
 */
export interface DefenseStyleConfig {
  style: DefenseStyle;
  label: string;
  icon: string;
  description: string;
  example: string;
  voiceStyle: VoiceStyle;
  color: string;
}