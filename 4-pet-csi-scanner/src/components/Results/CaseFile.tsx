// =====================================================
// PET CSI SCANNER - 案件檔案組件
// 顯示單個風險物品的詳細信息
// =====================================================

'use client';

import { useState } from 'react';
import { MapPin, Clock, DollarSign, Check, X } from 'lucide-react';
import { HUDFrame, CyberButton } from '@/components/Shared';
import { NeonText } from '@/components/Shared/NeonText';
import { useSelectedHazard, markHazardResolved } from '@/stores/csiStore';
import { Hazard } from '@/types';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// 主組件：案件檔案
// -----------------------------------------------------

export function CaseFile() {
  const selectedHazard = useSelectedHazard();

  if (!selectedHazard) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <HUDFrame variant="default" className="text-center">
          <p className="text-hud-blue/70">請先選擇一個風險物品</p>
        </HUDFrame>
      </div>
    );
  }

  return <CaseFileContent hazard={selectedHazard} />;
}

interface CaseFileContentProps {
  hazard: Hazard;
}

function CaseFileContent({ hazard }: CaseFileContentProps) {
  const [isGeneratingPrediction, setIsGeneratingPrediction] = useState(false);
  const [predictionImage, setPredictionImage] = useState<string | null>(null);
  const [resolvedFixes, setResolvedFixes] = useState<Set<string>>(new Set());

  // 處理生成預測圖
  const handleGeneratePrediction = async () => {
    setIsGeneratingPrediction(true);

    // 模擬 API 調用
    setTimeout(() => {
      setPredictionImage('/api/placeholder/400/300');
      setIsGeneratingPrediction(false);
    }, 2000);
  };

  // 處理修復項目勾選
  const handleToggleFix = (index: number) => {
    setResolvedFixes((prev) => {
      const next = new Set(prev);
      if (next.has(index.toString())) {
        next.delete(index.toString());
      } else {
        next.add(index.toString());
      }
      return next;
    });
  };

  // 處理標記為已處理
  const handleMarkResolved = () => {
    if (resolvedFixes.size === 0) return;

    markHazardResolved(hazard.id);
    setResolvedFixes(new Set());
  };

  // 所有修復都完成了
  const allFixesResolved = resolvedFixes.size === hazard.fixInstructions.length;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* 標題 */}
        <div className="text-center space-y-2">
          <NeonText color="yellow" intensity="high">
            📁 CASE FILE #{hazard.id}
          </NeonText>
          <div className="h-px bg-gradient-to-r from-transparent via-hud-blue to-transparent" />
        </div>

        {/* 基本信息卡片 */}
        <HUDFrame variant="warning" className="space-y-4">
          {/* 物品名稱和位置 */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-orbitron font-bold text-2xl text-hud-blue mb-2">
                🛑 {hazard.itemName}
              </h2>
              <div className="flex items-center gap-2 text-sm text-hud-blue/70">
                <MapPin className="w-4 h-4" />
                <span>{hazard.locationDescription}</span>
              </div>
            </div>

            {/* 風險等級徽章 */}
            <div
              className={cn(
                "px-4 py-2 rounded-lg border-2",
                hazard.dangerLevel >= 90 && "border-risk-critical bg-risk-critical/10",
                hazard.dangerLevel >= 75 && hazard.dangerLevel < 90 && "border-risk-high bg-risk-high/10",
                hazard.dangerLevel >= 50 && hazard.dangerLevel < 75 && "border-risk-medium bg-risk-medium/10",
                hazard.dangerLevel < 50 && "border-risk-low bg-risk-low/10"
              )}
            >
              <div className="text-center">
                <div className={cn(
                  "text-2xl font-orbitron font-bold",
                  hazard.dangerLevel >= 90 && "text-risk-critical",
                  hazard.dangerLevel >= 75 && hazard.dangerLevel < 90 && "text-risk-high",
                  hazard.dangerLevel >= 50 && hazard.dangerLevel < 75 && "text-risk-medium",
                  hazard.dangerLevel < 50 && "text-risk-low"
                )}>
                  {hazard.dangerLevel}%
                </div>
                <div className="text-xs text-hud-blue/60">風險</div>
              </div>
            </div>
          </div>

          {/* 統計信息 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-hud-blue/60" />
              <div>
                <div className="text-xs text-hud-blue/60">預計時間</div>
                <div className="font-orbitron font-bold text-hud-blue">
                  {hazard.urgency === 'high' ? '30 分鐘內' :
                   hazard.urgency === 'medium' ? '1 小時內' :
                   '數小時內'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-hud-blue/60" />
              <div>
                <div className="text-xs text-hud-blue/60">預計損失</div>
                <div className="font-orbitron font-bold text-risk-medium">
                  {hazard.estimatedCost}
                </div>
              </div>
            </div>
          </div>
        </HUDFrame>

        {/* 作案動機 */}
        <HUDFrame variant="default" title="💡 作案動機" size="sm">
          <p className="text-hud-blue/90 italic leading-relaxed">
            &ldquo;{hazard.petMotivation}&rdquo;
          </p>
        </HUDFrame>

        {/* 破壞預測 */}
        <HUDFrame variant="default" title="💥 犯罪預測模擬">
          {!predictionImage ? (
            <div className="text-center py-8">
              <p className="text-hud-blue/70 mb-4">
                生成 AI 預測圖片，展示可能的破壞場景
              </p>
              <CyberButton
                variant="primary"
                onClick={handleGeneratePrediction}
                isLoading={isGeneratingPrediction}
              >
                {isGeneratingPrediction ? '生成中...' : '生成預測圖'}
              </CyberButton>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="aspect-video bg-cyber-gray rounded-lg overflow-hidden">
                <img
                  src={predictionImage}
                  alt="Crime prediction"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-hud-blue/80">
                {hazard.destructionPrediction}
              </p>
            </div>
          )}
        </HUDFrame>

        {/* 防禦方案 */}
        <HUDFrame
          variant={allFixesResolved ? "success" : "default"}
          title="✅ 防禦方案"
          className="space-y-3"
        >
          {hazard.fixInstructions.map((fix, index) => {
            const isResolved = resolvedFixes.has(index.toString());

            return (
              <button
                key={index}
                onClick={() => handleToggleFix(index)}
                className={cn(
                  "w-full p-4 rounded-lg border-2 transition-all duration-200",
                  "hover:scale-[1.02] active:scale-[0.98]",
                  isResolved
                    ? "border-neon-green bg-neon-green/10"
                    : "border-hud-blue/30 bg-cyber-gray/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5",
                    isResolved
                      ? "border-neon-green bg-neon-green"
                      : "border-hud-blue/40"
                  )}>
                    {isResolved && <Check className="w-4 h-4 text-cyber-black" />}
                  </div>

                  <span className={cn(
                    "flex-1 text-left",
                    isResolved ? "text-neon-green line-through" : "text-hud-blue"
                  )}>
                    {fix}
                  </span>
                </div>
              </button>
            );
          })}

          {/* 標記為已處理按鈕 */}
          {resolvedFixes.size > 0 && (
            <div className="pt-4 border-t border-hud-blue/20">
              <CyberButton
                variant={allFixesResolved ? "primary" : "primary"}
                fullWidth
                onClick={handleMarkResolved}
              >
                {allFixesResolved ? '✓ 已完成所有防禦措施' : `已完成 ${resolvedFixes.size} 項措施`}
              </CyberButton>
            </div>
          )}
        </HUDFrame>
      </div>
    </div>
  );
}
