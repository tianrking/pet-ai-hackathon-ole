// =====================================================
// PET CSI SCANNER - 主頁面
// 路由到不同的應用階段
// =====================================================

'use client';

import { useCSIStore } from '@/stores/csiStore';
import { AppStage } from '@/types';
import { MissionBriefing } from '@/components/Briefing/MissionBriefing';
import { CameraView } from '@/components/Scanner/CameraView';
import { ScanAnimation } from '@/components/Analysis/ScanAnimation';
import { HazardMap } from '@/components/Results/HazardMap';
import { CaseFile } from '@/components/Results/CaseFile';
import { SecureChecklist } from '@/components/Defense/SecureChecklist';
import { useEffect } from 'react';

/**
 * 主頁面組件
 * 根據當前應用階段顯示對應的組件
 */
export default function Home() {
  const { currentStage, setStage } = useCSIStore();

  // 根據當前階段渲染對應組件
  const renderStage = () => {
    switch (currentStage) {
      case AppStage.BRIEFING:
        return <MissionBriefing />;

      case AppStage.SCANNING:
        return <CameraView />;

      case AppStage.ANALYZING:
        // 這裡需要傳入 imageUrl，實際應用中從 store 獲取
        return (
          <ScanAnimation
            imageUrl={useCSIStore.getState().uploadedImage || ''}
            onComplete={() => setStage(AppStage.RESULTS)}
          />
        );

      case AppStage.RESULTS:
        // 顯示風險地圖
        return <HazardMap />;

      case AppStage.DEFENSE:
        // 顯示防禦清單
        return <SecureChecklist />;

      default:
        return <MissionBriefing />;
    }
  };

  return <>{renderStage()}</>;
}
