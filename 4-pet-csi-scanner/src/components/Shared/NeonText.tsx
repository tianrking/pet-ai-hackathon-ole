// =====================================================
// PET CSI SCANNER - 霓虹文字效果組件
// 提供多種霓虹燈風格的文字效果
// =====================================================

import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// 霓虹效果類型
// -----------------------------------------------------

export type NeonColor =
  | 'green'       // 綠色霓虹（默認）
  | 'blue'        // 藍色霓虹
  | 'red'         // 紅色霓虹
  | 'yellow'      // 黃色霓虹
  | 'pink';       // 粉紅色霓虹

export type NeonIntensity = 'low' | 'medium' | 'high';

// -----------------------------------------------------
// 霓虹文字組件
// -----------------------------------------------------

interface NeonTextProps extends HTMLAttributes<HTMLSpanElement> {
  color?: NeonColor;
  intensity?: NeonIntensity;
  children: ReactNode;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
  flicker?: boolean;    // 是否添加閃爍效果
}

/**
 * 霓虹文字組件
 * 為文字添加賽博朋克風格的霓虹發光效果
 *
 * @example
 * <NeonText color="blue" intensity="high">
 *   PET CSI SCANNER
 * </NeonText>
 */
export function NeonText({
  color = 'green',
  intensity = 'medium',
  children,
  as: Component = 'span',
  flicker = false,
  className,
  ...props
}: NeonTextProps) {
  // 顏色配置
  const colorConfig = {
    green: {
      text: 'text-neon-green',
      shadowLow: 'drop-shadow-[0_0_5px_rgba(0,255,65,0.8)]',
      shadowMedium: 'drop-shadow-[0_0_10px_rgba(0,255,65,0.8)] drop-shadow-[0_0_20px_rgba(0,255,65,0.6)]',
      shadowHigh: 'drop-shadow-[0_0_10px_rgba(0,255,65,1)] drop-shadow-[0_0_20px_rgba(0,255,65,0.8)] drop-shadow-[0_0_40px_rgba(0,255,65,0.6)]',
    },
    blue: {
      text: 'text-hud-blue',
      shadowLow: 'drop-shadow-[0_0_5px_rgba(0,191,255,0.8)]',
      shadowMedium: 'drop-shadow-[0_0_10px_rgba(0,191,255,0.8)] drop-shadow-[0_0_20px_rgba(0,191,255,0.6)]',
      shadowHigh: 'drop-shadow-[0_0_10px_rgba(0,191,255,1)] drop-shadow-[0_0_20px_rgba(0,191,255,0.8)] drop-shadow-[0_0_40px_rgba(0,191,255,0.6)]',
    },
    red: {
      text: 'text-alert-red',
      shadowLow: 'drop-shadow-[0_0_5px_rgba(255,0,51,0.8)]',
      shadowMedium: 'drop-shadow-[0_0_10px_rgba(255,0,51,0.8)] drop-shadow-[0_0_20px_rgba(255,0,51,0.6)]',
      shadowHigh: 'drop-shadow-[0_0_10px_rgba(255,0,51,1)] drop-shadow-[0_0_20px_rgba(255,0,51,0.8)] drop-shadow-[0_0_40px_rgba(255,0,51,0.6)]',
    },
    yellow: {
      text: 'text-neon-yellow',
      shadowLow: 'drop-shadow-[0_0_5px_rgba(255,255,0,0.8)]',
      shadowMedium: 'drop-shadow-[0_0_10px_rgba(255,255,0,0.8)] drop-shadow-[0_0_20px_rgba(255,255,0,0.6)]',
      shadowHigh: 'drop-shadow-[0_0_10px_rgba(255,255,0,1)] drop-shadow-[0_0_20px_rgba(255,255,0,0.8)] drop-shadow-[0_0_40px_rgba(255,255,0,0.6)]',
    },
    pink: {
      text: 'text-pink-500',
      shadowLow: 'drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]',
      shadowMedium: 'drop-shadow-[0_0_10px_rgba(236,72,153,0.8)] drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]',
      shadowHigh: 'drop-shadow-[0_0_10px_rgba(236,72,153,1)] drop-shadow-[0_0_20px_rgba(236,72,153,0.8)] drop-shadow-[0_0_40px_rgba(236,72,153,0.6)]',
    },
  };

  const config = colorConfig[color];
  const shadow = config[`shadow${intensity.charAt(0).toUpperCase()}${intensity.slice(1)}` as keyof typeof config];

  return (
    <Component
      className={cn(
        config.text,
        shadow,
        'font-orbitron font-bold tracking-wider',
        flicker && 'animate-pulse',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

// -----------------------------------------------------
// 霓虹標題組件（預設樣式）
// -----------------------------------------------------

interface NeonHeadingProps extends Omit<NeonTextProps, 'as'> {
  level: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * 霓虹標題組件
 * 自動使用適當的 h1-h6 標籤
 *
 * @example
 * <NeonHeading level={1} color="blue">
 *   PET CSI SCANNER
 * </NeonHeading>
 */
export function NeonHeading({
  level,
  color = 'green',
  intensity = 'high',
  children,
  className,
  ...props
}: NeonHeadingProps) {
  const sizeStyles = {
    1: 'text-4xl md:text-6xl lg:text-7xl',
    2: 'text-3xl md:text-5xl lg:text-6xl',
    3: 'text-2xl md:text-4xl lg:text-5xl',
    4: 'text-xl md:text-3xl lg:text-4xl',
    5: 'text-lg md:text-2xl lg:text-3xl',
    6: 'text-base md:text-xl lg:text-2xl',
  };

  const HeadingTag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

  return (
    <NeonText
      as={HeadingTag}
      color={color}
      intensity={intensity}
      className={cn(sizeStyles[level], className)}
      {...props}
    >
      {children}
    </NeonText>
  );
}

// -----------------------------------------------------
// 打字機文字組件
// -----------------------------------------------------

interface TypewriterTextProps extends HTMLAttributes<HTMLSpanElement> {
  text: string;
  speed?: number;        // 打字速度（毫秒/字符）
  delay?: number;        // 開始延遲（毫秒）
  cursor?: boolean;      // 是否顯示游標
  onComplete?: () => void;
}

/**
 * 打字機效果文字組件
 * 逐字顯示文字，模擬終端機輸入效果
 *
 * @example
 * <TypewriterText
 *   text="ANALYZING HAZARD LEVELS..."
 *   speed={50}
 *   cursor
 * />
 */
export function TypewriterText({
  text,
  speed = 100,
  delay = 0,
  cursor = true,
  onComplete,
  className,
}: TypewriterTextProps) {
  // 這個組件需要使用 Framer Motion 或 React state 來實現動畫
  // 這裡提供簡化版本
  return (
    <span className={cn('font-hud', className)}>
      {text}
      {cursor && (
        <span className="animate-pulse">_</span>
      )}
    </span>
  );
}

// -----------------------------------------------------
// 閃爍文字組件
// -----------------------------------------------------

interface BlinkTextProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  speed?: 'slow' | 'normal' | 'fast';
}

/**
 * 閃爍文字組件
 * 創建警告或注意效果
 *
 * @example
 * <BlinkText speed="fast" color="red">
 *   ⚠️ HIGH RISK ⚠️
 * </BlinkText>
 */
export function BlinkText({
  children,
  speed = 'normal',
  className,
}: BlinkTextProps) {
  const speedMap = {
    slow: 'animate-[pulse_3s_ease-in-out_infinite]',
    normal: 'animate-[pulse_1.5s_ease-in-out_infinite]',
    fast: 'animate-[pulse_0.5s_ease-in-out_infinite]',
  };

  return (
    <span className={cn('inline-block', speedMap[speed], className)}>
      {children}
    </span>
  );
}
