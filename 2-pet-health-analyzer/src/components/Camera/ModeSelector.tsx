"use client";

import { motion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";
import { SpecimenType } from "@/types";
import { SPECIMEN_MODES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ModeSelectorProps {
  selectedMode: SpecimenType | null;
  onSelectMode: (mode: SpecimenType) => void;
}

export function ModeSelector({
  selectedMode,
  onSelectMode,
}: ModeSelectorProps) {
  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-healthy to-healthy/80 text-white mb-4 shadow-lg">
          <Camera className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          選擇採集模式
        </h2>
        <p className="text-gray-600">
          選擇要分析的健康標本類型
        </p>
      </motion.div>

      {/* Mode Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SPECIMEN_MODES.map((mode, index) => {
          const isSelected = selectedMode === mode.type;
          const IconEmoji = mode.icon;

          return (
            <motion.button
              key={mode.type}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelectMode(mode.type)}
              className={cn(
                "relative p-6 rounded-2xl border-2 transition-all duration-300",
                "hover:shadow-lg hover:scale-[1.02]",
                "text-left group",
                isSelected
                  ? "border-primary bg-primary/5 shadow-lg"
                  : "border-gray-200 bg-white hover:border-primary/50"
              )}
            >
              {/* Selection Indicator */}
              {isSelected && (
                <motion.div
                  layoutId="selectedMode"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 pointer-events-none"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              {/* Content */}
              <div className="relative z-10">
                {/* Icon & Label */}
                <div className="flex items-start gap-4 mb-3">
                  <motion.div
                    className={cn(
                      "flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-3xl",
                      "bg-gradient-to-br shadow-inner",
                      mode.color
                    )}
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {IconEmoji}
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {mode.label}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {mode.description}
                    </p>
                  </div>
                </div>

                {/* Guidelines Preview */}
                <div className="space-y-1.5">
                  {mode.guidelines.slice(0, 2).map((guideline, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-xs text-gray-500"
                    >
                      <Sparkles className="w-3 h-3 text-primary/60" />
                      <span>{guideline}</span>
                    </div>
                  ))}
                  {mode.guidelines.length > 2 && (
                    <div className="text-xs text-primary font-medium pl-5">
                      +{mode.guidelines.length - 2} 更多提示
                    </div>
                  )}
                </div>
              </div>

              {/* Selection Badge */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Footer Note */}
      {selectedMode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl"
        >
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div className="flex-1">
              <h4 className="font-semibold text-blue-900 mb-1">
                攝影提示
              </h4>
              <ul className="space-y-1 text-sm text-blue-800">
                {SPECIMEN_MODES.find((m) => m.type === selectedMode)?.guidelines.map(
                  (guideline, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {guideline}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
