// =====================================================
// PET CSI SCANNER - 防禦清單組件
// 第五幕：一鍵防禦方案
// 顯示所有需要處理的風險並追蹤進度
// =====================================================

'use client';

import { useState, useEffect } from 'react';
import { Shield, CheckCircle2, Circle, Trophy } from 'lucide-react';
import { HUDFrame, CyberButton } from '@/components/Shared';
import { NeonText, NeonHeading } from '@/components/Shared/NeonText';
import { useCSIStore, useUnresolvedHazards, useScanStats, generateCertificate } from '@/stores/csiStore';
import { Hazard } from '@/types';
import { cn, calculateROI } from '@/lib/utils';

// -----------------------------------------------------
// 防禦項目組件
// -----------------------------------------------------

interface DefenseItemProps {
  hazard: Hazard;
  isCompleted: boolean;
  onToggle: () => void;
  index: number;
}

function DefenseItem({ hazard, isCompleted, onToggle, index }: DefenseItemProps) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "w-full p-4 rounded-lg border-2 transition-all duration-300",
        "hover:scale-[1.01] active:scale-[0.99]",
        isCompleted
          ? "border-neon-green bg-neon-green/10 opacity-60"
          : "border-alert-red/50 bg-alert-red/5"
      )}
    >
      <div className="flex items-start gap-4">
        {/* 序號 */}
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-orbitron font-bold text-sm",
          isCompleted
            ? "bg-neon-green text-cyber-black"
            : "bg-alert-red/20 text-alert-red"
        )}>
          {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : index + 1}
        </div>

        {/* 內容 */}
        <div className="flex-1 text-left">
          <div className={cn(
            "font-orbitron font-bold mb-1",
            isCompleted ? "text-neon-green" : "text-alert-red"
          )}>
            {hazard.itemName}
          </div>
          <div className="text-sm text-hud-blue/70 mb-2">
            {hazard.locationDescription}
          </div>

          {/* 第一條修復建議 */}
          <div className={cn(
            "text-sm p-2 rounded border",
            isCompleted
              ? "border-neon-green/30 bg-neon-green/5 text-neon-green/80"
              : "border-hud-blue/20 bg-hud-blue/5 text-hud-blue/80"
          )}>
            {isCompleted ? '✓ 已處理' : `→ ${hazard.fixInstructions[0]}`}
          </div>
        </div>

        {/* 節省金額 */}
        <div className="text-right flex-shrink-0">
          <div className="text-xs text-hud-blue/60">節省</div>
          <div className={cn(
            "font-orbitron font-bold",
            isCompleted ? "text-neon-green" : "text-risk-medium"
          )}>
            {hazard.estimatedCost}
          </div>
        </div>
      </div>
    </button>
  );
}

// -----------------------------------------------------
// 安全認證組件
// -----------------------------------------------------

interface SafeCertificateProps {
  show: boolean;
  onClose: () => void;
}

function SafeCertificate({ show, onClose }: SafeCertificateProps) {
  const certificate = generateCertificate();

  if (!show || !certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cyber-black/90 backdrop-blur-sm">
      <div className="w-full max-w-md animate-in zoom-in-95 duration-300">
        <HUDFrame variant="success" className="text-center space-y-6">
          {/* 認證印章 */}
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-neon-green animate-pulse" />
            <div className="absolute inset-4 rounded-full border-2 border-neon-green/60" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Trophy className="w-12 h-12 text-neon-green mb-1" />
              <div className="text-2xl">⭐⭐⭐⭐⭐</div>
            </div>
          </div>

          {/* 標題 */}
          <NeonHeading level={2} color="green" intensity="high">
            ✨ SAFE HOUSE CERTIFIED ✨
          </NeonHeading>

          {/* 認證信息 */}
          <div className="space-y-3 font-hud text-sm">
            <div className="flex justify-between">
              <span className="text-hud-blue/60">認證編號：</span>
              <span className="text-neon-green">{certificate.certificationNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-hud-blue/60">完成日期：</span>
              <span className="text-neon-green">
                {new Date(certificate.date).toLocaleDateString('zh-TW')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-hud-blue/60">已處理風險：</span>
              <span className="text-neon-green">{certificate.totalHazardsResolved} 項</span>
            </div>
            <div className="flex justify-between">
              <span className="text-hud-blue/60">風險等級：</span>
              <span className="text-neon-green">{certificate.riskLevelAchieved}</span>
            </div>
            <div className="h-px bg-hud-blue/20 my-2" />
            <div className="flex justify-between">
              <span className="text-hud-blue/60">預計節省：</span>
              <span className="text-neon-green font-orbitron font-bold text-lg">
                {certificate.estimatedSavings}
              </span>
            </div>
          </div>

          {/* 恭喜訊息 */}
          <div className="py-4 px-6 rounded-lg bg-neon-green/10 border border-neon-green/30">
            <p className="text-neon-green font-bold text-center">
              🎉 恭喜！你的家現在看起來：
            </p>
            <ul className="text-sm text-neon-green/80 mt-2 space-y-1">
              <li>✓ 零高風險物品</li>
              <li>✓ 零中風險物品</li>
              <li>✓ 99% 破壞預防率</li>
            </ul>
            <p className="text-neon-green text-center mt-3 font-orbitron font-bold">
              你現在可以放心出門了！
            </p>
          </div>

          {/* 操作按鈕 */}
          <div className="flex gap-3">
            <CyberButton variant="primary" onClick={onClose} fullWidth>
              關閉認證
            </CyberButton>
          </div>
        </HUDFrame>
      </div>
    </div>
  );
}

// -----------------------------------------------------
// 主組件：防禦清單
// -----------------------------------------------------

export function SecureChecklist() {
  const { analysisResult, reset } = useCSIStore();
  const unresolvedHazards = useUnresolvedHazards();
  const stats = useScanStats();

  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [showCertificate, setShowCertificate] = useState(false);

  // 計算統計數據
  const totalSavings = unresolvedHazards.reduce((sum, hazard) => {
    const cost = parseInt(hazard.estimatedCost.replace(/[^0-9]/g, '')) || 0;
    return sum + cost;
  }, 0);

  const estimatedTime = unresolvedHazards.length * 2; // 假設每項 2 分鐘
  const roi = calculateROI(totalSavings, estimatedTime);

  // 處理切換完成狀態
  const handleToggleItem = (hazardId: string) => {
    setCompletedItems((prev) => {
      const next = new Set(prev);
      if (next.has(hazardId)) {
        next.delete(hazardId);
      } else {
        next.add(hazardId);
      }
      return next;
    });
  };

  // 處理完成全部
  const handleCompleteAll = () => {
    setShowCertificate(true);
  };

  // 處理重新掃描
  const handleRescan = () => {
    reset();
  };

  // 檢查是否全部完成
  const allComplete = completedItems.size === unresolvedHazards.length && unresolvedHazards.length > 0;

  if (!analysisResult) return null;

  return (
    <>
      <div className="min-h-screen flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-2xl space-y-6">
          {/* 標題 */}
          <div className="text-center space-y-2">
            <NeonText color="blue" intensity="high">
              🛡️ DEFENSE PROTOCOL
            </NeonText>
            <p className="text-hud-blue/70 text-sm">
              執行防禦措施，保護你的家
            </p>
          </div>

          {/* 進度概覽 */}
          <div className="grid grid-cols-3 gap-4">
            <HUDFrame variant="default" size="sm">
              <div className="text-center">
                <div className="text-3xl font-orbitron font-bold text-hud-blue mb-1">
                  {unresolvedHazards.length}
                </div>
                <div className="text-xs text-hud-blue/60">待處理風險</div>
              </div>
            </HUDFrame>

            <HUDFrame variant="success" size="sm">
              <div className="text-center">
                <div className="text-3xl font-orbitron font-bold text-neon-green mb-1">
                  {completedItems.size}
                </div>
                <div className="text-xs text-hud-blue/60">已完成</div>
              </div>
            </HUDFrame>

            <HUDFrame variant="warning" size="sm">
              <div className="text-center">
                <div className="text-3xl font-orbitron font-bold text-risk-medium mb-1">
                  ${totalSavings}
                </div>
                <div className="text-xs text-hud-blue/60">預計節省</div>
              </div>
            </HUDFrame>
          </div>

          {/* 進度條 */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-hud-blue/70">整體進度</span>
              <span className="font-orbitron text-neon-green">
                {unresolvedHazards.length > 0
                  ? Math.round((completedItems.size / unresolvedHazards.length) * 100)
                  : 0}%
              </span>
            </div>
            <div className="h-3 bg-cyber-gray rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-neon-green to-hud-blue transition-all duration-500"
                style={{
                  width: `${unresolvedHazards.length > 0
                    ? (completedItems.size / unresolvedHazards.length) * 100
                    : 0}%`
                }}
              />
            </div>
          </div>

          {/* 防禦清單 */}
          {unresolvedHazards.length > 0 ? (
            <HUDFrame
              variant={allComplete ? "success" : "default"}
              title="待處理風險"
              className="space-y-3"
            >
              {unresolvedHazards.map((hazard, index) => (
                <DefenseItem
                  key={hazard.id}
                  hazard={hazard}
                  isCompleted={completedItems.has(hazard.id)}
                  onToggle={() => handleToggleItem(hazard.id)}
                  index={index}
                />
              ))}
            </HUDFrame>
          ) : (
            <HUDFrame variant="success" className="text-center py-12">
              <Shield className="w-16 h-16 text-neon-green mx-auto mb-4" />
              <NeonHeading level={3} color="green">
                所有風險已處理！
              </NeonHeading>
              <p className="text-hud-blue/70 mt-4">
                你的家現在是安全的
              </p>
            </HUDFrame>
          )}

          {/* 統計信息 */}
          {unresolvedHazards.length > 0 && (
            <HUDFrame variant="terminal" size="sm" className="space-y-2">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-terminal-green/60">預計處理時間：</span>
                  <span className="ml-2 font-orbitron text-terminal-green">
                    {estimatedTime} 分鐘
                  </span>
                </div>
                <div>
                  <span className="text-terminal-green/60">投資回報率：</span>
                  <span className="ml-2 font-orbitron text-terminal-green">
                    {roi}
                  </span>
                </div>
              </div>
            </HUDFrame>
          )}

          {/* 操作按鈕 */}
          <div className="flex gap-4">
            {allComplete ? (
              <CyberButton
                variant="primary"
                size="lg"
                onClick={handleCompleteAll}
                fullWidth
                icon={<Trophy className="w-5 h-5" />}
              >
                查看安全認證
              </CyberButton>
            ) : (
              <>
                <CyberButton
                  variant="secondary"
                  onClick={handleRescan}
                  icon={<Shield className="w-5 h-5" />}
                >
                  重新掃描
                </CyberButton>
                <CyberButton
                  variant="primary"
                  onClick={handleCompleteAll}
                  disabled={!allComplete}
                  className={cn(
                    "flex-1",
                    allComplete && "animate-pulse"
                  )}
                >
                  {allComplete ? '領取安全認證' : `完成所有措施 (${completedItems.size}/${unresolvedHazards.length})`}
                </CyberButton>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 安全認證彈窗 */}
      <SafeCertificate
        show={showCertificate}
        onClose={() => setShowCertificate(false)}
      />
    </>
  );
}
