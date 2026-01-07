import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 合併 Tailwind CSS 類名
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 格式化日期
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/**
 * 獲取健康狀態對應的顏色
 */
export function getHealthStatusColor(status: string): string {
  switch (status) {
    case "normal":
      return "text-healthy";
    case "attention_needed":
      return "text-attention";
    case "urgent":
      return "text-urgent";
    default:
      return "text-gray-500";
  }
}

/**
 * 獲取健康狀態對應的背景色
 */
export function getHealthStatusBgColor(status: string): string {
  switch (status) {
    case "normal":
      return "bg-healthy-bg";
    case "attention_needed":
      return "bg-attention-bg";
    case "urgent":
      return "bg-urgent-bg";
    default:
      return "bg-gray-100";
  }
}

/**
 * 獲取健康分數等級
 */
export function getScoreGrade(score: number): {
  grade: string;
  color: string;
  icon: string;
} {
  if (score >= 90) {
    return {
      grade: "優秀",
      color: "text-healthy",
      icon: "🎉",
    };
  } else if (score >= 75) {
    return {
      grade: "良好",
      color: "text-healthy",
      icon: "👍",
    };
  } else if (score >= 60) {
    return {
      grade: "需要關注",
      color: "text-attention",
      icon: "⚠️",
    };
  } else {
    return {
      grade: "建議就醫",
      color: "text-urgent",
      icon: "🏥",
    };
  }
}

/**
 * 延遲函數
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 生成唯一 ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * 截斷文本
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "...";
}
