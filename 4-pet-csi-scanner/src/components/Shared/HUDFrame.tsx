// =====================================================
// PET CSI SCANNER - HUD 框架組件
// 賽博風格的容器框架，用於包裝內容區域
// =====================================================

import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// HUD 框架變體
// -----------------------------------------------------

export type HUDVariant =
  | 'default'     // 默認樣式（藍色）
  | 'success'     // 成功樣式（綠色）
  | 'warning'     // 警告樣式（橙色）
  | 'danger'      // 危險樣式（紅色）
  | 'terminal';   // 終端樣式（終端機綠）

export type HUDSize = 'sm' | 'md' | 'lg' | 'full';

// -----------------------------------------------------
// HUD 框架組件
// -----------------------------------------------------

interface HUDFrameProps extends HTMLAttributes<HTMLDivElement> {
  variant?: HUDVariant;
  size?: HUDSize;
  title?: string;
  icon?: ReactNode;
  children: ReactNode;
  scanLine?: boolean;        // 是否顯示掃描線動畫
  glow?: boolean;            // 是否顯示發光效果
}

/**
 * HUD 框架組件
 * 創建具有賽博朋克風格的內容容器
 *
 * @example
 * <HUDFrame variant="danger" title="警告">
 *   <p>檢測到高風險物品</p>
 * </HUDFrame>
 */
export function HUDFrame({
  variant = 'default',
  size = 'md',
  title,
  icon,
  children,
  scanLine = false,
  glow = true,
  className,
  ...props
}: HUDFrameProps) {
  // 變體顏色配置
  const variantColors = {
    default: {
      border: 'border-hud-blue/30',
      shadow: 'shadow-[0_0_20px_rgba(0,191,255,0.3)]',
      glow: 'before:from-hud-blue',
      title: 'text-hud-blue',
      bg: 'bg-cyber-black/95',
    },
    success: {
      border: 'border-neon-green/30',
      shadow: 'shadow-[0_0_20px_rgba(0,255,65,0.3)]',
      glow: 'before:from-neon-green',
      title: 'text-neon-green',
      bg: 'bg-cyber-black/95',
    },
    warning: {
      border: 'border-risk-medium/30',
      shadow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]',
      glow: 'before:from-risk-medium',
      title: 'text-risk-medium',
      bg: 'bg-cyber-black/95',
    },
    danger: {
      border: 'border-alert-red/30',
      shadow: 'shadow-[0_0_20px_rgba(255,0,51,0.3)]',
      glow: 'before:from-alert-red',
      title: 'text-alert-red',
      bg: 'bg-cyber-black/95',
    },
    terminal: {
      border: 'border-terminal-green/30',
      shadow: 'shadow-[0_0_20px_rgba(0,255,0,0.2)]',
      glow: 'before:from-terminal-green',
      title: 'text-terminal-green',
      bg: 'bg-black/98',
    },
  };

  const colors = variantColors[variant];

  // 尺寸配置
  const sizeStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    full: 'p-4 md:p-6 lg:p-8',
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        'border-2 backdrop-blur-sm',
        colors.border,
        colors.shadow,
        glow && 'before:absolute before:top-0 before:left-20 before:right-20 before:h-[2px] before:bg-gradient-to-r before:from-transparent before:via-current before:to-transparent',
        colors.bg,
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {/* 掃描線動畫 */}
      {scanLine && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="scan-line" />
        </div>
      )}

      {/* 角落裝飾 */}
      <div className={cn(
        "absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 opacity-50",
        variant === 'terminal' ? 'border-terminal-green' : 'border-hud-blue'
      )} />
      <div className={cn(
        "absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 opacity-50",
        variant === 'terminal' ? 'border-terminal-green' : 'border-hud-blue'
      )} />
      <div className={cn(
        "absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 opacity-50",
        variant === 'terminal' ? 'border-terminal-green' : 'border-hud-blue'
      )} />
      <div className={cn(
        "absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 opacity-50",
        variant === 'terminal' ? 'border-terminal-green' : 'border-hud-blue'
      )} />

      {/* 標題區域 */}
      {(title || icon) && (
        <div className={cn(
          "flex items-center gap-3 mb-6 pb-4 border-b",
          variant === 'terminal' ? 'border-terminal-green/20' : 'border-hud-blue/20'
        )}>
          {icon && (
            <div className={cn("flex-shrink-0", colors.title)}>
              {icon}
            </div>
          )}
          {title && (
            <h2 className={cn(
              "font-orbitron font-bold text-lg tracking-wider uppercase",
              colors.title
            )}>
              {title}
            </h2>
          )}
        </div>
      )}

      {/* 內容區域 */}
      <div className="relative z-10">
        {children}
      </div>

      {/* 背景網格 */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(currentColor 1px, transparent 1px),
            linear-gradient(90deg, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }} />
      </div>
    </div>
  );
}

// -----------------------------------------------------
// HUD 面板組件（更簡潔的版本）
// -----------------------------------------------------

interface HUDPanelProps extends HTMLAttributes<HTMLDivElement> {
  variant?: HUDVariant;
  children: ReactNode;
}

/**
 * 輕量級的 HUD 面板
 * 適合不需要完整框架的內容
 */
export function HUDPanel({
  variant = 'default',
  children,
  className,
  ...props
}: HUDPanelProps) {
  const variantColors = {
    default: 'border-hud-blue/20 bg-hud-blue/5',
    success: 'border-neon-green/20 bg-neon-green/5',
    warning: 'border-risk-medium/20 bg-risk-medium/5',
    danger: 'border-alert-red/20 bg-alert-red/5',
    terminal: 'border-terminal-green/20 bg-terminal-green/5',
  };

  return (
    <div
      className={cn(
        'border rounded p-4',
        variantColors[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
