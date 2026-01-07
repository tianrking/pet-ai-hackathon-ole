"use client";

import { motion } from "framer-motion";
import { Gavel } from "lucide-react";
import { cn } from "@/lib/utils";

interface GavelProps {
  className?: string;
  size?: number;
  animate?: boolean;
  onClick?: () => void;
}

export function GavelIcon({
  className,
  size = 24,
  animate = false,
  onClick,
}: GavelProps) {
  return (
    <Gavel
      className={cn(
        "text-court-gold transition-colors",
        animate && "hover:text-court-gold-light",
        onClick && "cursor-pointer",
        className
      )}
      size={size}
      onClick={onClick}
    />
  );
}

export function AnimatedGavel({ className, size = 64 }: GavelProps) {
  return (
    <motion.div
      className={cn("inline-block", className)}
      animate={{
        rotate: [0, -15, 15, 0],
      }}
      transition={{
        duration: 0.5,
        repeat: Infinity,
        repeatDelay: 3,
      }}
    >
      <Gavel className="text-court-gold" size={size} />
    </motion.div>
  );
}

export function GavelStrike({
  className,
  size = 80,
  onStrikeEnd,
}: GavelProps & { onStrikeEnd?: () => void }) {
  return (
    <motion.div
      className={cn("inline-block", className)}
      initial={{ rotate: -30, y: -50 }}
      animate={{
        rotate: [-30, 30, 0],
        y: [-50, 0, 0],
      }}
      transition={{
        duration: 0.5,
        times: [0, 0.7, 1],
        onComplete: onStrikeEnd,
      }}
    >
      <Gavel className="text-court-gold" size={size} />
    </motion.div>
  );
}
