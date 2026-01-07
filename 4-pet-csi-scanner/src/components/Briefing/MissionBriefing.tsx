// =====================================================
// PET CSI SCANNER - 任務簡報組件
// 第一幕：任務簡報界面
// 用於建立寵物檔案
// =====================================================

'use client';

import { useState } from 'react';
import { Shield, Dog, Cat } from 'lucide-react';
import { HUDFrame, CyberButton } from '@/components/Shared';
import { NeonText, NeonHeading } from '@/components/Shared/NeonText';
import { useCSIStore, createDefaultProfile } from '@/stores/csiStore';
import { PetType, PetAge, CriminalHistory, AppStage } from '@/types';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// 寵物類型選擇卡組件
// -----------------------------------------------------

interface PetTypeCardProps {
  type: PetType;
  icon: React.ReactNode;
  title: string;
  description: string;
  isSelected: boolean;
  onSelect: () => void;
}

function PetTypeCard({
  type,
  icon,
  title,
  description,
  isSelected,
  onSelect,
}: PetTypeCardProps) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'relative p-6 rounded-lg border-2 transition-all duration-300',
        'hover:scale-105 active:scale-100',
        isSelected
          ? 'border-neon-green bg-neon-green/10 shadow-[0_0_20px_rgba(0,255,65,0.3)]'
          : 'border-hud-blue/30 bg-cyber-gray/50 hover:border-hud-blue/60'
      )}
    >
      {/* 圖標 */}
      <div className={cn(
        "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center",
        isSelected ? "bg-neon-green/20" : "bg-hud-blue/10"
      )}>
        <div className={cn(
          "w-12 h-12",
          isSelected ? "text-neon-green" : "text-hud-blue/60"
        )}>
          {icon}
        </div>
      </div>

      {/* 標題和描述 */}
      <h3 className={cn(
        "font-orbitron font-bold text-lg mb-2 text-center",
        isSelected ? "text-neon-green" : "text-hud-blue"
      )}>
        {title}
      </h3>
      <p className="text-sm text-hud-blue/70 text-center">
        {description}
      </p>

      {/* 選中指示器 */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-neon-green animate-pulse" />
      )}
    </button>
  );
}

// -----------------------------------------------------
// 選項按鈕組件
// -----------------------------------------------------

interface OptionButtonProps {
  label: string;
  description: string;
  isSelected: boolean;
  onSelect: () => void;
}

function OptionButton({
  label,
  description,
  isSelected,
  onSelect,
}: OptionButtonProps) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full p-4 rounded-lg border-2 transition-all duration-300 text-left',
        'hover:scale-[1.02] active:scale-[0.98]',
        isSelected
          ? 'border-neon-green bg-neon-green/10'
          : 'border-hud-blue/30 bg-cyber-gray/50 hover:border-hud-blue/60'
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className={cn(
            "font-orbitron font-bold mb-1",
            isSelected ? "text-neon-green" : "text-hud-blue"
          )}>
            {label}
          </h4>
          <p className="text-sm text-hud-blue/70">
            {description}
          </p>
        </div>

        {/* 選中指示器 */}
        <div className={cn(
          "w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ml-3",
          isSelected
            ? "border-neon-green bg-neon-green/20"
            : "border-hud-blue/30"
        )}>
          {isSelected && (
            <div className="w-3 h-3 rounded-full bg-neon-green" />
          )}
        </div>
      </div>
    </button>
  );
}

// -----------------------------------------------------
// 主組件：任務簡報
// -----------------------------------------------------

export function MissionBriefing() {
  const { setPetProfile, setStage } = useCSIStore();

  // 表單狀態
  const [selectedType, setSelectedType] = useState<PetType | null>(null);
  const [selectedAge, setSelectedAge] = useState<PetAge | null>(null);
  const [selectedHistory, setSelectedHistory] = useState<CriminalHistory | null>(null);

  // 檢查是否可以繼續
  const canProceed = selectedType && selectedAge && selectedHistory;

  // 處理提交
  const handleStart = () => {
    if (!canProceed) return;

    const profile = createDefaultProfile(
      selectedType!,
      selectedAge!,
      selectedHistory!
    );

    setPetProfile(profile);
    setStage(AppStage.SCANNING);
  };

  // 寵物類型選項
  const petTypes = [
    {
      type: PetType.DOG,
      icon: <Dog className="w-full h-full" />,
      title: '狗狗模式',
      description: '側重檢測：低處物品、電線、垃圾桶、可咬物品',
    },
    {
      type: PetType.CAT,
      icon: <Cat className="w-full h-full" />,
      title: '貓咪模式',
      description: '側重檢測：高處物品、易碎品、小物件、溫暖區域',
    },
  ];

  // 年齡選項
  const ageOptions = [
    {
      value: PetAge.PUPPY,
      label: '幼犬 / 幼貓',
      description: '0-1歲 · 好奇心強 · 咬一切 · 無法無天',
    },
    {
      value: PetAge.ADULT,
      label: '成年',
      description: '1-7歲 · 懂規矩但會測試底線 · 有既定偏好',
    },
    {
      value: PetAge.SENIOR,
      label: '老年',
      description: '7歲+ · 行動較緩慢 · 更需要安全照顧',
    },
  ];

  // 前科選項
  const historyOptions = [
    {
      value: CriminalHistory.FIRST_TIME,
      label: '初犯',
      description: '沒有已知破壞記錄，但仍可能測試邊界',
    },
    {
      value: CriminalHistory.REPEAT,
      label: '累犯',
      description: '有破壞前科，風險提升 50%',
    },
    {
      value: CriminalHistory.SERIAL,
      label: '連環破壞者',
      description: '⚠️ 極度危險！風險提升 100%，什麼都會被毀',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl space-y-8">
        {/* 標題區域 */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Shield className="w-16 h-16 text-neon-green animate-pulse" />
          </div>
          <NeonHeading level={1} color="blue">
            PET CSI: CHAOS INVESTIGATION
          </NeonHeading>
          <NeonText color="green" intensity="medium">
            嫌疑人檔案建立
          </NeonText>
        </div>

        {/* 主要表單 */}
        <HUDFrame
          variant="default"
          size="lg"
          scanLine
          className="space-y-8"
        >
          {/* 寵物類型選擇 */}
          <section>
            <h3 className="font-orbitron font-bold text-lg text-hud-blue mb-4">
              🐾 嫌疑人類型
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {petTypes.map((pet) => (
                <PetTypeCard
                  key={pet.type}
                  type={pet.type}
                  icon={pet.icon}
                  title={pet.title}
                  description={pet.description}
                  isSelected={selectedType === pet.type}
                  onSelect={() => setSelectedType(pet.type)}
                />
              ))}
            </div>
          </section>

          {/* 年齡選擇 */}
          <section>
            <h3 className="font-orbitron font-bold text-lg text-hud-blue mb-4">
              📅 年齡層
            </h3>
            <div className="space-y-3">
              {ageOptions.map((option) => (
                <OptionButton
                  key={option.value}
                  label={option.label}
                  description={option.description}
                  isSelected={selectedAge === option.value}
                  onSelect={() => setSelectedAge(option.value)}
                />
              ))}
            </div>
          </section>

          {/* 犯罪前科選擇 */}
          <section>
            <h3 className="font-orbitron font-bold text-lg text-hud-blue mb-4">
              📋 犯罪前科
            </h3>
            <div className="space-y-3">
              {historyOptions.map((option) => (
                <OptionButton
                  key={option.value}
                  label={option.label}
                  description={option.description}
                  isSelected={selectedHistory === option.value}
                  onSelect={() => setSelectedHistory(option.value)}
                />
              ))}
            </div>
          </section>

          {/* 提示信息 */}
          {selectedHistory === CriminalHistory.SERIAL && (
            <div className="p-4 rounded-lg border-2 border-alert-red bg-alert-red/10">
              <p className="font-orbitron font-bold text-alert-red text-center">
                ⚠️ 警告：檢測到連環破壞者
              </p>
              <p className="text-sm text-alert-red/80 text-center mt-2">
                極度危險！請確保所有貴重物品已妥善收藏。
              </p>
            </div>
          )}
        </HUDFrame>

        {/* 開始按鈕 */}
        <div className="flex justify-center">
          <CyberButton
            variant="primary"
            size="lg"
            disabled={!canProceed}
            onClick={handleStart}
          >
            開始掃描任務
          </CyberButton>
        </div>
      </div>
    </div>
  );
}
