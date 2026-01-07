// =====================================================
// PET CSI SCANNER - 風險地圖組件
// 第四幕：顯示帶標記的掃描結果
// 在圖片上疊加 AR 標記
// =====================================================

'use client';

import { useState, useRef, useEffect } from 'react';
import { AlertTriangle, AlertCircle, AlertOctagon, Info } from 'lucide-react';
import { HUDFrame } from '@/components/Shared';
import { NeonText } from '@/components/Shared/NeonText';
import { useCSIStore } from '@/stores/csiStore';
import { Hazard, DangerLevel, AppStage } from '@/types';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// 標記點組件
// -----------------------------------------------------

interface HazardMarkerProps {
  hazard: Hazard;
  isSelected: boolean;
  onClick: () => void;
  containerSize: { width: number; height: number };
}

function HazardMarker({ hazard, isSelected, onClick, containerSize }: HazardMarkerProps) {
  const markerRef = useRef<HTMLButtonElement>(null);

  // 根據危險等級獲取顏色和圖標
  const getMarkerStyle = () => {
    if (hazard.dangerLevel >= 90) {
      return {
        color: 'text-risk-critical',
        bg: 'bg-risk-critical',
        border: 'border-risk-critical',
        icon: AlertOctagon,
      };
    }
    if (hazard.dangerLevel >= 75) {
      return {
        color: 'text-risk-high',
        bg: 'bg-risk-high',
        border: 'border-risk-high',
        icon: AlertTriangle,
      };
    }
    if (hazard.dangerLevel >= 50) {
      return {
        color: 'text-risk-medium',
        bg: 'bg-risk-medium',
        border: 'border-risk-medium',
        icon: AlertCircle,
      };
    }
    return {
      color: 'text-risk-low',
      bg: 'bg-risk-low',
      border: 'border-risk-low',
      icon: Info,
    };
  };

  const style = getMarkerStyle();
  const Icon = style.icon;

  // 計算標記位置（百分比轉像素）
  const position = {
    left: `${hazard.coordinates.x}%`,
    top: `${hazard.coordinates.y}%`,
  };

  return (
    <button
      ref={markerRef}
      onClick={onClick}
      className={cn(
        "absolute -translate-x-1/2 -translate-y-1/2",
        "transition-all duration-300 hover:scale-110 active:scale-95",
        "group z-10"
      )}
      style={position}
    >
      {/* 標記圓圈 */}
      <div
        className={cn(
          "relative flex items-center justify-center",
          "w-12 h-12 rounded-full border-3 bg-cyber-black/90",
          style.border,
          isSelected && "ring-4 ring-white/30 animate-pulse"
        )}
      >
        <Icon className={cn("w-6 h-6", style.color)} />

        {/* 脈動動畫 */}
        <div
          className={cn(
            "absolute inset-0 rounded-full animate-ping opacity-30",
            style.bg
          )}
        />
      </div>

      {/* 標籤（hover 時顯示） */}
      <div
        className={cn(
          "absolute left-full ml-3 top-1/2 -translate-y-1/2",
          "whitespace-nowrap px-3 py-2 rounded-lg",
          "bg-cyber-black/95 border-2 backdrop-blur-sm",
          "opacity-0 group-hover:opacity-100 transition-opacity duration-200",
          "pointer-events-none",
          style.border
        )}
      >
        <div className="text-xs text-hud-blue/60 mb-1">
          風險 {hazard.dangerLevel}%
        </div>
        <div className={cn("font-orbitron font-bold text-sm", style.color)}>
          {hazard.itemName}
        </div>
      </div>

      {/* 連線到標籤 */}
      <div
        className={cn(
          "absolute top-1/2 left-6 h-px bg-current opacity-30",
          "group-hover:opacity-100 transition-opacity duration-200",
          style.color
        )}
        style={{ width: '12px' }}
      />
    </button>
  );
}

// -----------------------------------------------------
// 風險圖例組件
// -----------------------------------------------------

interface RiskLegendProps {
  hazards: Hazard[];
}

function RiskLegend({ hazards }: RiskLegendProps) {
  // 統計各風險等級的數量
  const stats = hazards.reduce((acc, hazard) => {
    if (hazard.dangerLevel >= 90) acc.critical++;
    else if (hazard.dangerLevel >= 75) acc.high++;
    else if (hazard.dangerLevel >= 50) acc.medium++;
    else acc.low++;
    return acc;
  }, { low: 0, medium: 0, high: 0, critical: 0 });

  const legendItems = [
    { label: '嚴重', count: stats.critical, color: 'risk-critical' },
    { label: '高風險', count: stats.high, color: 'risk-high' },
    { label: '中風險', count: stats.medium, color: 'risk-medium' },
    { label: '低風險', count: stats.low, color: 'risk-low' },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {legendItems.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-gray border border-hud-blue/20"
        >
          <div className={cn("w-3 h-3 rounded-full", `bg-${item.color}`)} />
          <span className="text-xs text-hud-blue/80">
            {item.label}: {item.count}
          </span>
        </div>
      ))}
    </div>
  );
}

// -----------------------------------------------------
// 主組件：風險地圖
// -----------------------------------------------------

export function HazardMap() {
  const { analysisResult, selectedHazardId, selectHazard, setStage } = useCSIStore();

  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // 更新容器尺寸
  useEffect(() => {
    if (!containerRef.current) return;

    const updateSize = () => {
      if (containerRef.current) {
        setContainerSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  if (!analysisResult) return null;

  const { hazards, scanSummary, imageUrl } = analysisResult;

  // 按下轉查看詳情
  const handleViewDetails = () => {
    // 在 hazardMap 和 caseFile 之間導航的邏輯會在主頁面處理
    // 這裡不需要做任何事
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-6">
        {/* 標題 */}
        <div className="text-center space-y-2">
          <NeonText color="blue" intensity="high">
            📊 CRIME SCENE ANALYSIS
          </NeonText>
          <RiskLegend hazards={hazards} />
        </div>

        {/* 風險地圖 */}
        <div ref={containerRef} className="relative">
          <HUDFrame variant="default" className="overflow-hidden">
            {/* 圖片容器 */}
            <div className="relative aspect-video">
              <img
                src={imageUrl}
                alt="Crime scene"
                className="w-full h-full object-cover"
              />

              {/* 標記點 */}
              <div className="absolute inset-0">
                {hazards.map((hazard) => (
                  <HazardMarker
                    key={hazard.id}
                    hazard={hazard}
                    isSelected={selectedHazardId === hazard.id}
                    onClick={() => selectHazard(hazard.id)}
                    containerSize={containerSize}
                  />
                ))}
              </div>

              {/* 網格覆蓋 */}
              <div className="absolute inset-0 pointer-events-none opacity-10">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: `
                      linear-gradient(currentColor 1px, transparent 1px),
                      linear-gradient(90deg, currentColor 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px',
                  }}
                />
              </div>
            </div>
          </HUDFrame>
        </div>

        {/* 摘要信息 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 發現風險 */}
          <HUDFrame variant="default" size="sm">
            <div className="text-center">
              <div className="text-3xl font-orbitron font-bold text-hud-blue mb-1">
                {scanSummary.totalHazardsFound}
              </div>
              <div className="text-xs text-hud-blue/60">發現潛在風險</div>
            </div>
          </HUDFrame>

          {/* 整體危險等級 */}
          <HUDFrame
            variant={
              scanSummary.overallRiskLevel === 'CRITICAL' ? 'danger' :
              scanSummary.overallRiskLevel === 'HIGH' ? 'danger' :
              scanSummary.overallRiskLevel === 'MEDIUM' ? 'warning' :
              'success'
            }
            size="sm"
          >
            <div className="text-center">
              <div className="text-2xl font-orbitron font-bold mb-1">
                {scanSummary.overallRiskLevel}
              </div>
              <div className="text-xs text-hud-blue/60">整體危險等級</div>
            </div>
          </HUDFrame>

          {/* 預計損失 */}
          <HUDFrame variant="warning" size="sm">
            <div className="text-center">
              <div className="text-3xl font-orbitron font-bold text-risk-medium mb-1">
                {scanSummary.estimatedDamageCost}
              </div>
              <div className="text-xs text-hud-blue/60">預計潛在損失</div>
            </div>
          </HUDFrame>
        </div>

        {/* 已選風險預覽 */}
        {selectedHazardId && (
          <HUDFrame variant="warning" className="space-y-3">
            {(() => {
              const selectedHazard = hazards.find(h => h.id === selectedHazardId);
              if (!selectedHazard) return null;

              return (
                <>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-orbitron font-bold text-lg text-hud-blue mb-1">
                        🛑 {selectedHazard.itemName}
                      </h3>
                      <p className="text-sm text-hud-blue/70">
                        {selectedHazard.locationDescription}
                      </p>
                    </div>
                    <div className={cn(
                      "px-3 py-1 rounded-full text-sm font-orbitron font-bold",
                      selectedHazard.dangerLevel >= 75 ? "bg-risk-high/20 text-risk-high" :
                      selectedHazard.dangerLevel >= 50 ? "bg-risk-medium/20 text-risk-medium" :
                      "bg-risk-low/20 text-risk-low"
                    )}>
                      風險 {selectedHazard.dangerLevel}%
                    </div>
                  </div>

                  <p className="text-sm text-hud-blue/80 italic">
                    &ldquo;{selectedHazard.petMotivation}&rdquo;
                  </p>

                  <div className="flex justify-end">
                    <button
                      onClick={handleViewDetails}
                      className="text-sm text-neon-green hover:underline font-orbitron"
                    >
                      查看完整案件檔案 →
                    </button>
                  </div>
                </>
              );
            })()}
          </HUDFrame>
        )}

        {/* 操作按鈕 */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setStage(AppStage.DEFENSE)}
            className="px-6 py-3 rounded-lg border-2 border-hud-blue text-hud-blue font-orbitron font-bold hover:bg-hud-blue/10 transition-colors"
          >
            跳到防禦方案
          </button>
        </div>
      </div>
    </div>
  );
}
