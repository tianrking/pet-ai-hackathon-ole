"use client";

import { motion } from "framer-motion";
import { Brain, Zap, Activity, Microscope } from "lucide-react";

interface ProcessingIndicatorProps {
  stage: "analyzing" | "processing" | "generating" | "complete";
}

export function ProcessingIndicator({ stage }: ProcessingIndicatorProps) {
  const stages = {
    analyzing: {
      icon: Microscope,
      title: "AI 診斷中",
      description: "正在深度分析標本特徵",
      color: "from-blue-500 to-cyan-500",
    },
    processing: {
      icon: Brain,
      title: "數據處理中",
      description: "比對醫學知識庫",
      color: "from-purple-500 to-pink-500",
    },
    generating: {
      icon: Zap,
      title: "生成報告",
      description: "整理分析結果",
      color: "from-orange-500 to-yellow-500",
    },
    complete: {
      icon: Activity,
      title: "分析完成",
      description: "準備查看結果",
      color: "from-green-500 to-emerald-500",
    },
  };

  const currentStage = stages[stage];
  const Icon = currentStage.icon;

  return (
    <motion.div
      className="flex flex-col items-center gap-4 p-6"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      key={stage}
    >
      {/* Icon with Gradient Background */}
      <motion.div
        className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${currentStage.color} flex items-center justify-center text-white shadow-lg`}
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Icon className="w-10 h-10" />

        {/* Ripple Effect */}
        <motion.div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${currentStage.color}`}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      </motion.div>

      {/* Title */}
      <motion.h3
        className="text-xl font-bold text-gray-900"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {currentStage.title}
      </motion.h3>

      {/* Description */}
      <motion.p
        className="text-sm text-gray-600 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {currentStage.description}
      </motion.p>

      {/* Pulsing Dots */}
      <div className="flex gap-2 mt-2">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentStage.color}`}
            animate={{
              scale: [1, 1.5, 1],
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
    </motion.div>
  );
}
