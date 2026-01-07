// =====================================================
// PET CSI SCANNER - 賽博風格按鈕組件
// 可重用的按鈕組件，支持多種風格
// =====================================================

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// 按鈕變體類型
// -----------------------------------------------------

export type CyberButtonVariant =
  | 'primary'      // 主要按鈕（綠色）
  | 'secondary'    // 次要按鈕（藍色邊框）
  | 'danger'       // 危險按鈕（紅色）
  | 'ghost';       // 幽靈按鈕（透明背景）

export type CyberButtonSize = 'sm' | 'md' | 'lg';

// -----------------------------------------------------
// 按鈕組件
// -----------------------------------------------------

interface CyberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: CyberButtonVariant;
  size?: CyberButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

/**
 * 賽博風格按鈕組件
 *
 * @example
 * <CyberButton variant="primary" size="md">
 *   開始掃描
 * </CyberButton>
 *
 * @example
 * <CyberButton variant="danger" isLoading>
 *   處理中...
 * </CyberButton>
 */
export const CyberButton = forwardRef<HTMLButtonElement, CyberButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      icon,
      children,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    // 基礎樣式
    const baseStyles =
      'relative inline-flex items-center justify-center gap-2 font-orbitron font-bold uppercase tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

    // 尺寸樣式
    const sizeStyles = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    // 變體樣式
    const variantStyles = {
      primary: [
        'bg-neon-green text-cyber-black hover:bg-hud-blue hover:shadow-[0_0_30px_var(--hud-blue)] hover:-translate-y-0.5',
        'active:translate-y-0',
        'clip-path-cyber',
      ],
      secondary: [
        'bg-transparent text-hud-blue border-2 border-hud-blue',
        'hover:bg-hud-blue/10 hover:shadow-[0_0_20px_var(--hud-blue)] hover:-translate-y-0.5',
        'active:translate-y-0',
      ],
      danger: [
        'bg-alert-red text-white hover:bg-[#cc0029] hover:shadow-[0_0_30px_var(--alert-red)] hover:-translate-y-0.5',
        'active:translate-y-0',
        'clip-path-cyber',
      ],
      ghost: [
        'bg-transparent text-hud-blue/70 hover:text-hud-blue hover:bg-hud-blue/5',
        'active:bg-hud-blue/10',
      ],
    };

    // 寬度樣式
    const widthStyles = fullWidth ? 'w-full' : '';

    // 載入動畫
    const LoadingSpinner = () => (
      <svg
        className="animate-spin h-4 w-4"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    );

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          sizeStyles[size],
          variantStyles[variant],
          widthStyles,
          className
        )}
        {...props}
      >
        {/* 載入狀態 */}
        {isLoading && <LoadingSpinner />}

        {/* 圖標 */}
        {!isLoading && icon}

        {/* 子內容 */}
        <span>{children}</span>

        {/* 賽博風格裝飾角 */}
        {variant === 'primary' || variant === 'danger' ? (
          <>
            <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-current opacity-50" />
            <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-current opacity-50" />
            <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-current opacity-50" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-current opacity-50" />
          </>
        ) : null}

        {/* 按鈕閃光效果 */}
        <span className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite]" />
      </button>
    );
  }
);

CyberButton.displayName = 'CyberButton';
