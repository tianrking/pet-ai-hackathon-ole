"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ANALYSIS_STAGES } from "@/lib/constants";

interface LoadingScreenProps {
  progress: number;
  currentStage: string;
}

export function LoadingScreen({ progress, currentStage }: LoadingScreenProps) {
  const currentStageIndex = ANALYSIS_STAGES.findIndex(
    (stage) => stage.message === currentStage
  );

  return (
    <div className="w-full max-w-md mx-auto p-8">
      {/* Main Loading Animation */}
      <div className="flex flex-col items-center mb-8">
        {/* Spinning DNA Helix */}
        <div className="relative w-32 h-32 mb-6">
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-primary/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border-4 border-primary/40 border-t-transparent"
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-4 rounded-full border-4 border-primary/60 border-t-transparent border-r-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Loader2 className="w-12 h-12 text-primary" />
          </motion.div>
        </div>

        {/* Percentage */}
        <motion.div
          className="text-5xl font-bold text-gray-900 mb-2"
          key={progress}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {Math.round(progress)}%
        </motion.div>

        {/* Current Stage */}
        <motion.p
          className="text-gray-600 text-center"
          key={currentStage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {currentStage}
        </motion.p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-primary/80"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Stage Checklist */}
      <div className="space-y-3">
        {ANALYSIS_STAGES.map((stage, index) => {
          const isCompleted = index < currentStageIndex;
          const isCurrent = index === currentStageIndex;

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg transition-all duration-300",
                isCompleted && "bg-green-50",
                isCurrent && "bg-blue-50",
                !isCompleted && !isCurrent && "bg-gray-50"
              )}
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : isCurrent ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader2 className="w-5 h-5 text-primary" />
                  </motion.div>
                ) : (
                  <Circle className="w-5 h-5 text-gray-300" />
                )}
              </div>

              {/* Text */}
              <span
                className={cn(
                  "text-sm font-medium flex-1",
                  isCompleted && "text-green-700",
                  isCurrent && "text-primary",
                  !isCompleted && !isCurrent && "text-gray-500"
                )}
              >
                {stage.message}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Loading Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full bg-primary"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </div>
  );
}
