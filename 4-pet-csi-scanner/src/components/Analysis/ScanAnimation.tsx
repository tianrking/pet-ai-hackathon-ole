// =====================================================
// PET CSI SCANNER - 掃描動畫組件
// 第三幕：AI 分析動畫
// 顯示掃描進度和處理狀態
// =====================================================

'use client';

import { useEffect, useState } from 'react';
import { Scan, Check, Zap } from 'lucide-react';
import { HUDFrame } from '@/components/Shared';
import { NeonText } from '@/components/Shared/NeonText';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// 掃描階段定義
// -----------------------------------------------------

type ScanStage = 'identifying' | 'calculating' | 'analyzing' | 'predicting' | 'complete';

interface ScanStep {
  id: ScanStage;
  label: string;
  icon: React.ReactNode;
  duration: number;
}

const scanSteps: ScanStep[] = [
  {
    id: 'identifying',
    label: '識別物品中...',
    icon: <Scan className="w-5 h-5" />,
    duration: 1500,
  },
  {
    id: 'calculating',
    label: '計算風險係數...',
    icon: <Zap className="w-5 h-5" />,
    duration: 1500,
  },
  {
    id: 'analyzing',
    label: '分析嫌疑人作案模式...',
    icon: <Scan className="w-5 h-5" />,
    duration: 2000,
  },
  {
    id: 'predicting',
    label: '預測犯罪動機...',
    icon: <Zap className="w-5 h-5" />,
    duration: 1500,
  },
  {
    id: 'complete',
    label: '分析完成',
    icon: <Check className="w-5 h-5" />,
    duration: 0,
  },
];

// -----------------------------------------------------
// 主組件：掃描動畫
// -----------------------------------------------------

interface ScanAnimationProps {
  imageUrl: string;
  onComplete?: () => void;
  duration?: number; // 總持續時間（毫秒）
}

export function ScanAnimation({
  imageUrl,
  onComplete,
  duration = 8000,
}: ScanAnimationProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 計算每個步驟的時間間隔
    const stepDuration = duration / (scanSteps.length - 1);

    // 設置定時器來更新當前步驟
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        const next = prev + 1;

        if (next >= scanSteps.length) {
          clearInterval(interval);
          // 通知父組件掃描完成
          setTimeout(() => {
            onComplete?.();
          }, 500);
          return prev;
        }

        return next;
      });
    }, stepDuration);

    // 更新進度條
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 100 / (duration / 100);
        return Math.min(next, 100);
      });
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [duration, onComplete]);

  const isComplete = currentStepIndex >= scanSteps.length - 1;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* 標題 */}
        <div className="text-center space-y-2">
          <NeonText color="green" intensity="high">
            🔬 ANALYZING HAZARD LEVELS...
          </NeonText>
        </div>

        {/* 圖片掃描區域 */}
        <div className="relative">
          <HUDFrame variant="default" className="overflow-hidden">
            {/* 圖片 */}
            <div className="relative aspect-video">
              <img
                src={imageUrl}
                alt="Scanning"
                className="w-full h-full object-cover"
              />

              {/* 掃描線動畫 */}
              {!isComplete && (
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neon-green to-transparent"
                    style={{
                      animation: 'scan 2s linear infinite',
                      top: `${progress}%`,
                    }}
                  />
                </div>
              )}

              {/* 掃描網格覆蓋 */}
              <div className="absolute inset-0 pointer-events-none opacity-30">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(0,255,65,0.3) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0,255,65,0.3) 1px, transparent 1px)
                    `,
                    backgroundSize: '30px 30px',
                  }}
                />
              </div>

              {/* 發光效果 */}
              {!isComplete && (
                <div className="absolute inset-0 bg-neon-green/5 animate-pulse" />
              )}
            </div>
          </HUDFrame>
        </div>

        {/* 進度信息 */}
        <div className="space-y-4">
          {/* 進度條 */}
          <div className="relative h-2 bg-cyber-gray rounded-full overflow-hidden">
            <div
              className={cn(
                "absolute top-0 left-0 h-full transition-all duration-300",
                isComplete ? "bg-neon-green" : "bg-neon-green"
              )}
              style={{ width: `${progress}%` }}
            >
              {/* 閃光效果 */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shimmer_1.5s_infinite]" />
            </div>
          </div>

          {/* 當前步驟列表 */}
          <HUDFrame variant="terminal" size="sm">
            <div className="space-y-2">
              {scanSteps.map((step, index) => {
                const isActive = index === currentStepIndex;
                const isCompleted = index < currentStepIndex;
                const isPending = index > currentStepIndex;

                return (
                  <div
                    key={step.id}
                    className={cn(
                      "flex items-center gap-3 p-2 rounded transition-all duration-300",
                      isActive && "bg-terminal-green/10",
                      isCompleted && "opacity-60",
                      isPending && "opacity-30"
                    )}
                  >
                    {/* 圖標 */}
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                      isCompleted && "bg-neon-green",
                      isActive && "bg-neon-green/30 animate-pulse",
                      isPending && "bg-cyber-gray"
                    )}>
                      {isCompleted ? (
                        <Check className="w-4 h-4 text-cyber-black" />
                      ) : (
                        <div className={cn(
                          "w-4 h-4",
                          isActive ? "text-neon-green" : "text-gray-600"
                        )}>
                          {step.icon}
                        </div>
                      )}
                    </div>

                    {/* 標籤 */}
                    <span className={cn(
                      "font-hud text-sm flex-1",
                      isActive && "text-neon-green",
                      isCompleted && "text-terminal-green/60",
                      isPending && "text-gray-600"
                    )}>
                      {step.label}
                    </span>

                    {/* 活躍指示器 */}
                    {isActive && (
                      <div className="flex gap-1">
                        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse delay-75" />
                        <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse delay-150" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </HUDFrame>

          {/* 完成狀態 */}
          {isComplete && (
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-neon-green bg-neon-green/10">
                <Check className="w-6 h-6 text-neon-green" />
                <NeonText color="green" intensity="medium">
                  ✓ 分析完成
                </NeonText>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
