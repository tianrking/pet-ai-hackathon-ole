"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCourtStore } from "@/stores/courtStore";
import { cn } from "@/lib/utils";

interface CourtSceneProps {
  children: React.ReactNode;
  className?: string;
}

type CourtStage =
  | "upload"
  | "analyze"
  | "defense"
  | "verdict"
  | "complete"
  | "file_case";

const stageTitles: Record<CourtStage, string> = {
  file_case: "立案申請",
  upload: "證據上傳",
  analyze: "證據分析",
  defense: "辯護陳述",
  verdict: "判決宣讀",
  complete: "案件結束",
};

export function CourtScene({ children, className }: CourtSceneProps) {
  const { currentStage } = useCourtStore();

  return (
    <div
      className={cn(
        "min-h-screen py-8 px-4",
        "bg-gradient-to-b from-court-wood/95 via-court-wood/90 to-court-wood-dark/95",
        className
      )}
    >
      {/* Court Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <div className="court-card text-center">
          {/* Court Seal */}
          <motion.div
            className="flex justify-center mb-4"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 bg-court-gold/20 rounded-full blur-xl animate-pulse"></div>
              <div className="relative w-full h-full bg-court-wood rounded-full border-4 border-court-gold flex items-center justify-center">
                <span className="text-4xl">⚖️</span>
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <h1 className="font-cour text-3xl md:text-4xl text-court-gold font-bold mb-2">
            萌寵審判庭
          </h1>

          {/* Current Stage */}
          <AnimatePresence mode="wait">
            <motion.p
              key={currentStage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-script text-xl text-court-gold-light"
            >
              {stageTitles[currentStage as CourtStage]}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto"
      >
        {children}
      </motion.main>

      {/* Court Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-6xl mx-auto mt-12 text-center"
      >
        <div className="flex items-center justify-center gap-4 text-court-gold-light/60 text-sm">
          <span className="font-cour">Pet Court</span>
          <span>•</span>
          <span>Every pet deserves a fair trial</span>
          <span>•</span>
          <span>🐾</span>
        </div>
      </motion.footer>
    </div>
  );
}

interface CourtSectionProps {
  children: React.ReactNode;
  className?: string;
  stage?: CourtStage;
}

export function CourtSection({ children, className, stage }: CourtSectionProps) {
  const { currentStage } = useCourtStore();
  const isActive = !stage || currentStage === stage;

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.section
          key={currentStage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className={cn("court-card", className)}
        >
          {children}
        </motion.section>
      )}
    </AnimatePresence>
  );
}

interface CourtPanelProps {
  children: React.ReactNode;
  className?: string;
  position?: "left" | "center" | "right";
  variant?: "prosecution" | "defense" | "judge" | "witness";
}

const panelStyles = {
  prosecution: "border-l-4 border-red-600/70",
  defense: "border-l-4 border-blue-600/70",
  judge: "border-l-4 border-court-gold/70 bg-court-gold/10",
  witness: "border-l-4 border-green-600/70",
};

export function CourtPanel({
  children,
  className,
  position = "center",
  variant,
}: CourtPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "court-card",
        position === "left" && "text-left",
        position === "right" && "text-right",
        position === "center" && "text-center",
        variant && panelStyles[variant],
        className
      )}
    >
      {children}
    </motion.div>
  );
}

interface CourtDividerProps {
  className?: string;
  label?: string;
}

export function CourtDivider({ className, label }: CourtDividerProps) {
  return (
    <div className={cn("flex items-center gap-4 my-8", className)}>
      <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-court-gold/50 to-transparent"></div>
      {label && (
        <span className="font-cour text-court-gold/80 text-sm whitespace-nowrap">
          {label}
        </span>
      )}
      <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-court-gold/50 to-transparent"></div>
    </div>
  );
}
