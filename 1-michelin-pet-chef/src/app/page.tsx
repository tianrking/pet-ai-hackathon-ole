'use client';

import { useAppStore } from '@/stores/appStore';
import { useFoodAnalysis } from '@/hooks/useFoodAnalysis';
import { DualCameraView } from '@/components/camera/DualCameraView';
import { AnalyzingOverlay } from '@/components/analysis/AnalyzingOverlay';
import { DangerAlert } from '@/components/analysis/DangerAlert';
import { MichelinCard } from '@/components/michelin/MichelinCard';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function HomePage() {
  const { petImage, foodImage, currentStep, petType } = useAppStore();
  const { analyzeFood, isLoading } = useFoodAnalysis();

  const handleAnalyze = async () => {
    if (!petImage || !foodImage) return;

    await analyzeFood({
      petImage,
      foodImage,
      petType,
    });
  };

  return (
    <main className="min-h-screen">
      {/* 步驟 1: 拍照界面 */}
      {currentStep === 'capture' && (
        <>
          <DualCameraView />

          {/* 固定底部按鈕 */}
          <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/95 to-transparent">
            <div className="container mx-auto max-w-4xl">
              <Button
                onClick={handleAnalyze}
                disabled={!petImage || !foodImage || isLoading}
                className="w-full py-5 text-lg rounded-2xl font-bold flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="text-2xl">🔔</span>
                開始米其林評鑒
              </Button>

              {!petImage && (
                <motion.p
                  className="text-center text-neutral-500 text-sm mt-3"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  請先拍攝寵物照片
                </motion.p>
              )}
              {!foodImage && petImage && (
                <motion.p
                  className="text-center text-neutral-500 text-sm mt-3"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  請拍攝食物照片
                </motion.p>
              )}
            </div>
          </div>
        </>
      )}

      {/* 步驟 2: 分析中 */}
      {currentStep === 'analyzing' && <AnalyzingOverlay />}

      {/* 步驟 3A: 危險結果 */}
      {currentStep === 'result' && <DangerAlert />}

      {/* 步驟 3B: 安全結果 */}
      {currentStep === 'result' && <MichelinCard />}
    </main>
  );
}
