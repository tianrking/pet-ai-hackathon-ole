"use client";

import { motion } from "framer-motion";
import { Gavel } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileCaseButtonProps {
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
}

export function FileCaseButton({
  disabled = false,
  onClick,
  className,
  variant = "primary",
}: FileCaseButtonProps) {
  const baseStyles =
    "relative overflow-hidden px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300";

  const variantStyles = {
    primary:
      "bg-court-gold text-court-wood hover:bg-court-gold-light shadow-lg",
    secondary:
      "bg-court-robe/80 backdrop-blur-sm text-court-gold border-2 border-court-gold hover:bg-court-robe",
  };

  return (
    <motion.button
      disabled={disabled}
      onClick={onClick}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      className={cn(
        baseStyles,
        variantStyles[variant],
        disabled && "opacity-50 cursor-not-allowed hover:scale-100",
        className
      )}
    >
      {/* Animated Background Effect */}
      {!disabled && (
        <motion.div
          className="absolute inset-0 bg-white/20"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.5 }}
        />
      )}

      <span className="relative flex items-center justify-center gap-3">
        <Gavel className="w-6 h-6" />
        <span>開始審理</span>
      </span>

      {/* Glow Effect */}
      {!disabled && (
        <motion.div
          className="absolute -inset-1 bg-court-gold/30 blur-lg rounded-lg -z-10"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </motion.button>
  );
}

interface StepIndicatorProps {
  steps: Array<{ label: string; completed: boolean; current: boolean }>;
  className?: string;
}

export function StepIndicator({
  steps,
  className,
}: StepIndicatorProps) {
  return (
    <div className={cn("flex items-center justify-center gap-2", className)}>
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          {/* Step Circle */}
          <motion.div
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-cour font-bold text-sm border-2 transition-all",
              step.completed
                ? "bg-court-gold text-court-wood border-court-gold"
                : step.current
                ? "bg-court-wood text-court-gold border-court-gold gold-glow"
                : "bg-court-wood/50 text-court-gold-light/50 border-court-gold/30"
            )}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            {step.completed ? "✓" : index + 1}
          </motion.div>

          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div
              className={cn(
                "w-16 h-0.5 mx-2",
                step.completed ? "bg-court-gold" : "bg-court-gold/30"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
