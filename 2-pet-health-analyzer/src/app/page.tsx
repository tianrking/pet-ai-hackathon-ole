"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ModeSelector } from "@/components/Camera/ModeSelector";
import { SpecimenCamera } from "@/components/Camera/SpecimenCamera";
import { ScannerAnimation } from "@/components/Analysis/ScannerAnimation";
import { LoadingScreen } from "@/components/Analysis/LoadingScreen";
import { HealthDashboard } from "@/components/Results/HealthDashboard";
import { PoopEmoji } from "@/components/Fun/PoopEmoji";
import { DietaryAdvice } from "@/components/Recommendations/DietaryAdvice";
import { VetDecision } from "@/components/Recommendations/VetDecision";
import { ActionPlan } from "@/components/Recommendations/ActionPlan";
import { useAppStore } from "@/stores/appStore";
import { SpecimenType } from "@/types";
import { ANALYSIS_STAGES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";

export default function HomePage() {
  const {
    currentStep,
    selectedMode,
    capturedImage,
    isAnalyzing,
    analysisProgress,
    analysisStage,
    analysisResult,
    poopPersonality,
    poopMessage,
    setCurrentStep,
    setSelectedMode,
    setCapturedImage,
    reset,
  } = useAppStore();

  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  // 模擬分析過程
  useEffect(() => {
    if (isAnalyzing && capturedImage) {
      const stages = ANALYSIS_STAGES;
      let currentProgress = 0;
      let stageIndex = 0;

      const interval = setInterval(() => {
        if (stageIndex < stages.length) {
          const stage = stages[stageIndex];
          const progressIncrement = (stage.duration / 100) * 100;

          currentProgress += progressIncrement;
          if (currentProgress > 100) currentProgress = 100;

          // 更新進度
          const totalProgress = Math.min(
            ((stageIndex + 1) / stages.length) * 100,
            currentProgress
          );

          setCurrentStageIndex(stageIndex);
          // 這裡應該調用 store 的 setAnalysisProgress
          // 為了簡化，我們使用本地狀態

          // 階段完成
          if (currentProgress >= (stageIndex + 1) * (100 / stages.length)) {
            stageIndex++;
          }

          if (stageIndex >= stages.length) {
            clearInterval(interval);
            // 分析完成，切換到結果頁面
            setTimeout(() => {
              setCurrentStep("results");
            }, 500);
          }
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isAnalyzing, capturedImage, setCurrentStep]);

  const handleModeSelect = (mode: SpecimenType) => {
    setSelectedMode(mode);
    setCurrentStep("capture");
  };

  const handleCapture = (imageUrl: string) => {
    setCapturedImage(imageUrl);
    setCurrentStep("analyzing");
    // 開始分析
    // 這裡應該調用 API
  };

  const handleReset = () => {
    reset();
    setCurrentStageIndex(0);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-healthy to-healthy/80 text-white flex items-center justify-center text-xl">
              🏥
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                寵物健康分析器
              </h1>
              <p className="text-xs text-gray-600">AI 診斷 · 健康預警</p>
            </div>
          </div>

          {currentStep !== "mode-select" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              重新開始
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Mode Selection */}
          {currentStep === "mode-select" && (
            <motion.div
              key="mode-select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ModeSelector
                selectedMode={selectedMode}
                onSelectMode={handleModeSelect}
              />
            </motion.div>
          )}

          {/* Step 2: Camera / Upload */}
          {currentStep === "capture" && selectedMode && (
            <motion.div
              key="capture"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentStep("mode-select")}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  返回
                </Button>
              </div>
              <SpecimenCamera
                mode={selectedMode}
                onCapture={handleCapture}
                onCancel={() => setCurrentStep("mode-select")}
              />
            </motion.div>
          )}

          {/* Step 3: Analyzing */}
          {currentStep === "analyzing" && capturedImage && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* Scanner Animation */}
                <div>
                  <ScannerAnimation imageUrl={capturedImage} isScanning={true} />
                </div>

                {/* Loading Screen */}
                <div className="flex items-center justify-center">
                  <LoadingScreen
                    progress={analysisProgress}
                    currentStage={
                      ANALYSIS_STAGES[currentStageIndex]?.message ||
                      "準備中..."
                    }
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Results */}
          {currentStep === "results" && capturedImage && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Health Dashboard */}
              <HealthDashboard
                score={78}
                status="attention_needed"
                metrics={[
                  { name: "顏色評估", value: 80, max: 100, icon: "🎨" },
                  { name: "形狀評估", value: 90, max: 100, icon: "📏" },
                  { name: "硬度評估", value: 70, max: 100, icon: "💪" },
                  { name: "異物檢測", value: 95, max: 100, icon: "🔍" },
                ]}
                problems={[
                  {
                    severity: "moderate",
                    finding: "檢測到未消化食物",
                    description: "發現未消化的玉米粒，可能是消化不良",
                    possibleCauses: ["進食過快", "消化酵素不足", "食物難消化"],
                  },
                  {
                    severity: "mild",
                    finding: "水分含量偏高",
                    description: "便便較軟，可能是飲水過多或輕微腹瀉",
                    possibleCauses: ["飲水過多", "輕微腸胃不適"],
                  },
                ]}
              />

              {/* Poop Emoji Character */}
              <PoopEmoji
                personality={poopPersonality || "worried"}
                message={
                  poopMessage ||
                  "嗯...主人，昨天那個玉米粒我明明嚼了三十次，它還是完整出來了！還有...能不能把牛肉乾煮軟一點？"
                }
                onPlayVoice={() => {
                  // 實現語音播放
                  console.log("Playing voice...");
                }}
              />

              {/* Recommendations */}
              <div className="grid md:grid-cols-2 gap-6">
                <DietaryAdvice
                  avoid={[
                    {
                      name: "牛肉乾",
                      reason: "太硬，難以消化",
                      alternatives: ["水煮雞胸肉", "罐頭食品"],
                    },
                    {
                      name: "玉米",
                      reason: "外殼難消化",
                      alternatives: ["南瓜泥", "胡蘿蔔"],
                    },
                  ]}
                  recommend={[
                    {
                      name: "白米粥",
                      reason: "易消化，提供碳水化合物",
                    },
                    {
                      name: "水煮雞胸肉",
                      reason: "軟嫩優質蛋白",
                    },
                    {
                      name: "南瓜泥",
                      reason: "含纖維，幫助成形",
                    },
                  ]}
                  supplements={["益生菌", "消化酵素"]}
                />

                <VetDecision
                  urgency="within_24h"
                  reason="發現未消化食物和軟便，建議檢查以排除消化系統問題"
                  symptoms=["軟便", "未消化食物", "可能消化不良"]}
                />
              </div>

              <ActionPlan
                actions={[
                  {
                    id: "1",
                    title: "調整飲食為易消化食物",
                    description: "暫時更換為白米粥和水煮雞胸肉",
                    priority: "high",
                    timeframe: "立即執行，持續2-3天",
                  },
                  {
                    id: "2",
                    title: "添加益生菌",
                    description: "每天添加益生菌幫助腸道健康",
                    priority: "high",
                    timeframe: "連續7天",
                  },
                  {
                    id: "3",
                    title: "密切觀察",
                    description: "注意後續排便狀況和整體精神",
                    priority: "medium",
                    timeframe: "持續觀察2-3天",
                  },
                  {
                    id: "4",
                    title: "如無改善就醫",
                    description: "若症狀持續或惡化，請就醫檢查",
                    priority: "high",
                    timeframe: "24小時內評估",
                  },
                ]}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600">
          <p className="mb-2">
            ⚠️ 本應用僅供參考，不能替代專業獸醫診斷
          </p>
          <p>
            若遇緊急情況，請立即聯繫獸醫或前往動物醫院
          </p>
        </div>
      </footer>
    </main>
  );
}
