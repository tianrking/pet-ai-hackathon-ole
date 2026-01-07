"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCourtStore } from "@/stores/courtStore";
import { CourtScene, CourtSection, CourtPanel } from "@/components/Courtroom/CourtScene";
import { CourtroomLoading } from "@/components/Shared/Loading";
import { CaseNumberBadge } from "@/components/Shared/CaseNumber";
import { GavelIcon } from "@/components/Shared/Gavel";

export default function CourtSessionPage() {
  const router = useRouter();
  const { currentCase, currentStage, setStage, setEvidence, setStage: updateStage } = useCourtStore();
  const [progress, setProgress] = useState(0);

  // Redirect if no case
  useEffect(() => {
    if (!currentCase) {
      router.push("/court/new");
    }
  }, [currentCase, router]);

  // Simulate court session flow
  useEffect(() => {
    if (!currentCase) return;

    const runSession = async () => {
      // Stage 1: Analyze
      setStage("analyze");
      await simulateProgress(3000);
      setProgress(25);

      // Stage 2: Defense
      setStage("defense");
      await simulateProgress(2500);
      setProgress(50);

      // Stage 3: Verdict
      setStage("verdict");
      await simulateProgress(3000);
      setProgress(75);

      // Stage 4: Complete
      setStage("complete");
      setProgress(100);
      await simulateProgress(1000);
    };

    runSession();
  }, [currentCase]);

  const simulateProgress = (duration: number) => {
    return new Promise((resolve) => setTimeout(resolve, duration));
  };

  if (!currentCase) {
    return (
      <CourtScene>
        <CourtroomLoading stage="uploading" />
      </CourtScene>
    );
  }

  return (
    <CourtScene>
      <div className="max-w-4xl mx-auto">
        {/* Case Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <CourtPanel variant="judge" className="p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <CaseNumberBadge caseNumber={currentCase.caseNumber} />
                <h2 className="font-cour text-2xl text-court-gold mt-3">
                  被告：{currentCase.pet.name}
                </h2>
                <p className="text-court-gold-light/70 text-sm mt-1">
                  {currentCase.pet.species === "dog" ? "狗狗" : "貓貓"}
                  {currentCase.pet.breed && ` · ${currentCase.pet.breed}`}
                  {currentCase.pet.age && ` · ${currentCase.pet.age} ${currentCase.pet.ageUnit === "months" ? "個月" : "歲"}`}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-court-gold-light/60 text-sm">案件進度</div>
                  <div className="text-court-gold font-semibold">{progress}%</div>
                </div>
                <div className="w-16 h-16 bg-court-wood/50 rounded-full flex items-center justify-center border-2 border-court-gold/30">
                  <GavelIcon size={28} animate={true} />
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="h-2 bg-court-wood-dark rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-court-gold/50 to-court-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </CourtPanel>
        </motion.div>

        {/* Stage Content */}
        <AnimatePresence mode="wait">
          {/* Analyzing Stage */}
          {currentStage === "analyze" && (
            <CourtSection key="analyze">
              <CourtroomLoading stage="analyzing" />
            </CourtSection>
          )}

          {/* Defense Stage */}
          {currentStage === "defense" && (
            <CourtSection key="defense">
              <CourtroomLoading stage="generating" />
            </CourtSection>
          )}

          {/* Verdict Stage */}
          {currentStage === "verdict" && (
            <CourtSection key="verdict">
              <CourtroomLoading stage="verdict" />
            </CourtSection>
          )}

          {/* Complete Stage */}
          {currentStage === "complete" && (
            <CourtSection key="complete">
              <CourtPanel variant="judge" className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="mb-6"
                >
                  <div className="w-24 h-24 mx-auto bg-court-gold/20 rounded-full flex items-center justify-center">
                    <span className="text-6xl">⚖️</span>
                  </div>
                </motion.div>

                <h2 className="font-cour text-3xl text-court-gold mb-4">
                  審理完成
                </h2>

                <p className="text-court-gold-light/80 mb-8">
                  AI 法官已經完成對案件 {currentCase.caseNumber} 的審理
                </p>

                <div className="flex gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push("/")}
                    className="court-button"
                  >
                    回到首頁
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push("/court/new")}
                    className="bg-court-robe/80 text-court-gold px-6 py-3 rounded-lg border-2 border-court-gold hover:bg-court-robe transition-all"
                  >
                    提交新案件
                  </motion.button>
                </div>
              </CourtPanel>
            </CourtSection>
          )}
        </AnimatePresence>
      </div>
    </CourtScene>
  );
}

// Import needed
import { AnimatePresence } from "framer-motion";
