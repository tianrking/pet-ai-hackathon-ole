"use client";

import { motion } from "framer-motion";
import { GavelIcon } from "./Gavel";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  message?: string;
  progress?: number;
  className?: string;
}

export function LoadingSpinner({
  message = "載入中...",
  progress,
  className,
}: LoadingSpinnerProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center p-8", className)}>
      {/* Animated Gavel */}
      <div className="relative w-24 h-24 mb-6">
        <div className="absolute inset-0 border-4 border-court-gold/25 rounded-full"></div>
        <motion.div
          className="absolute inset-0 border-4 border-court-gold border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        ></motion.div>
        <div className="absolute inset-0 flex items-center justify-center">
          <GavelIcon size={32} animate={true} />
        </div>
      </div>

      {/* Message */}
      <p className="text-court-gold text-lg font-cour mb-4">{message}</p>

      {/* Progress Bar */}
      {progress !== undefined && (
        <div className="w-full max-w-md">
          <div className="h-2 bg-court-wood-dark rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-court-gold"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            ></motion.div>
          </div>
          <p className="text-court-gold-light text-sm mt-2 text-center">
            {progress}%
          </p>
        </div>
      )}
    </div>
  );
}

interface CourtroomLoadingProps {
  stage?: "uploading" | "analyzing" | "generating" | "verdict";
  className?: string;
}

export function CourtroomLoading({
  stage = "analyzing",
  className,
}: CourtroomLoadingProps) {
  const messages = {
    uploading: "正在上傳證據...",
    analyzing: "AI 法官正在分析證據...",
    generating: "正在生成辯護詞...",
    verdict: "正在起草判決書...",
  };

  const animations = {
    uploading: "uploading",
    analyzing: "analyzing",
    generating: "generating",
    verdict: "verdict",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center p-12 min-h-[400px]",
        className
      )}
    >
      {/* Stage Badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="mb-8 px-6 py-2 bg-court-robe/80 backdrop-blur-sm rounded-full border border-court-gold/30"
      >
        <span className="font-cour text-court-gold text-sm uppercase tracking-wider">
          {stage}
        </span>
      </motion.div>

      {/* Animated Elements */}
      <div className="relative w-32 h-32 mb-8">
        {/* Outer Ring */}
        <motion.div
          className="absolute inset-0 border-4 border-court-gold/20 rounded-full"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        ></motion.div>

        {/* Middle Ring */}
        <motion.div
          className="absolute inset-4 border-4 border-court-gold/40 rounded-full"
          animate={{ scale: [1, 1.15, 1], rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        ></motion.div>

        {/* Inner Ring */}
        <motion.div
          className="absolute inset-8 border-4 border-court-gold/60 rounded-full border-t-transparent"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        ></motion.div>

        {/* Center Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <GavelIcon size={40} />
          </motion.div>
        </div>
      </div>

      {/* Loading Message */}
      <motion.p
        key={stage}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-court-gold text-xl font-script text-center mb-4"
      >
        {messages[stage]}
      </motion.p>

      {/* Dots Animation */}
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 bg-court-gold rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </div>
  );
}

interface FullPageLoadingProps {
  message?: string;
  subtext?: string;
}

export function FullPageLoading({
  message = "法庭準備中...",
  subtext,
}: FullPageLoadingProps) {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-court-wood via-court-wood-dark to-court-wood-light flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="mb-8"
        >
          <div className="relative w-40 h-40 mx-auto">
            <div className="absolute inset-0 bg-court-gold/20 rounded-full blur-3xl animate-pulse-glow"></div>
            <div className="absolute inset-4 bg-court-robe rounded-full flex items-center justify-center border-4 border-court-gold">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }}>
                <svg className="w-20 h-20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 6h18M3 12h18M3 18h18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="text-court-gold"
                  />
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <h2 className="font-cour text-3xl text-court-gold mb-4">{message}</h2>
        {subtext && (
          <p className="text-court-gold-light/70 font-script">{subtext}</p>
        )}

        <motion.div
          className="mt-8 flex justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-court-gold rounded-full"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
