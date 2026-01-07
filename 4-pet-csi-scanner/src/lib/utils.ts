// =====================================================
// PET CSI SCANNER - 工具函數庫
// 提供各種通用輔助函數
// =====================================================

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * 合併 Tailwind CSS 類別
 * 使用 clsx 和 tailwind-merge 來智能合併類別
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-blue-500', 'hover:bg-blue-600')
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 將本地圖片轉換為 Base64 字串
 * 用於上傳到 API 或顯示
 */
export async function imageToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // 移除 data:image/xxx;base64, 前綴（如果需要的話）
      resolve(result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * 將 Base64 字串轉換為 Blob
 */
export function base64ToBlob(base64: string, mimeType: string): Blob {
  const byteCharacters = atob(base64.split(',')[1]);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += 512) {
    const slice = byteCharacters.slice(offset, offset + 512);
    const byteNumbers = new Array(slice.length);

    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    byteArrays.push(new Uint8Array(byteNumbers));
  }

  return new Blob(byteArrays, { type: mimeType });
}

/**
 * 下載圖片到本地
 */
export function downloadImage(dataUrl: string, filename: string) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * 格式化金額顯示
 */
export function formatCost(cost: string | number): string {
  if (typeof cost === 'number') {
    return `$${cost.toLocaleString()}`;
  }
  // 如果已經是字串（如 "$50-100"），直接返回
  return cost;
}

/**
 * 計算投資回報率 (ROI)
 */
export function calculateROI(
  savings: number,
  timeSpentMinutes: number,
  hourlyValue: number = 30 // 假設每小時價值 $30
): string {
  const timeCost = (timeSpentMinutes / 60) * hourlyValue;
  const roi = ((savings - timeCost) / timeCost) * 100;
  return `${Math.round(roi)}%`;
}

/**
 * 根據危險等級獲取對應的顏色
 */
export function getDangerLevelColor(level: number): string {
  if (level >= 90) return '#DC2626'; // risk-critical
  if (level >= 75) return '#EF4444'; // risk-high
  if (level >= 50) return '#F59E0B'; // risk-medium
  return '#10B981'; // risk-low
}

/**
 * 根據風險等級獲取對應的 Emoji
 */
export function getRiskLevelEmoji(level: string): string {
  switch (level) {
    case 'LOW':
      return '🟢';
    case 'MEDIUM':
      return '🟡';
    case 'HIGH':
      return '🟠';
    case 'CRITICAL':
      return '🔴';
    default:
      return '⚪';
  }
}

/**
 * 延遲函數 (用於動畫或輪詢)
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
 * 格式化時間戳
 */
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleString('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * 計算處理時間（秒）
 */
export function calculateProcessingTime(startTime: number): number {
  return Math.round((Date.now() - startTime) / 1000);
}

/**
 * 將百分比坐標轉換為實際像素坐標
 */
export function percentageToPixels(
  percentage: number,
  containerSize: number
): number {
  return (percentage / 100) * containerSize;
}

/**
 * 將像素坐標轉換為百分比坐標
 */
export function pixelsToPercentage(
  pixels: number,
  containerSize: number
): number {
  return (pixels / containerSize) * 100;
}

/**
 * 檢查是否為有效的圖片 URL
 */
export function isValidImageUrl(url: string): boolean {
  return /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(url) || url.startsWith('data:image');
}

/**
 * 截斷文字（添加省略號）
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
}

/**
 * 將駝峰命名轉換為標籤格式
 * example: firstName -> First Name
 */
export function camelToLabel(camelCase: string): string {
  return camelCase
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

/**
 * 深度複製物件
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * 安全地解析 JSON
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

/**
 * 格式化檔案大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * 檢查是否為行動裝置
 */
export function isMobile(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

/**
 * 複製文字到剪貼簿
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return false;
  }

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * 生成分享文字
 */
export function generateShareText(
  petName: string,
  hazardsResolved: number,
  savings: string
): string {
  return `🕵️‍♂️ PET CSI Scanner

我剛用 Pet CSI 掃描了家裡，發現並處理了 ${hazardsResolved} 個潛在風險！

預計節省損失：${savings}

${petName} 的拆家計劃已被瓦解 😎

#PetCSI #寵物科技 #AI視覺`;
}
