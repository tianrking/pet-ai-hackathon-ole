"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { PoopPersonality } from "@/types";

interface PersonalityBadgeProps {
  personality: PoopPersonality;
  delay?: number;
}

export function PersonalityBadge({ personality, delay = 0 }: PersonalityBadgeProps) {
  const personalityInfo = {
    [PoopPersonality.CHEERFUL]: {
      label: "開朗型",
      emoji: "😊",
      color: "bg-green-100 text-green-800 border-green-300",
      bgColor: "bg-green-50",
    },
    [PoopPersonality.EMBARRASSED]: {
      label: "尷尬型",
      emoji: "😳",
      color: "bg-orange-100 text-orange-800 border-orange-300",
      bgColor: "bg-orange-50",
    },
    [PoopPersonality.GRUMPY]: {
      label: "固執型",
      emoji: "😤",
      color: "bg-red-100 text-red-800 border-red-300",
      bgColor: "bg-red-50",
    },
    [PoopPersonality.SAD]: {
      label: "受傷型",
      emoji: "😢",
      color: "bg-blue-100 text-blue-800 border-blue-300",
      bgColor: "bg-blue-50",
    },
    [PoopPersonality.WORRIED]: {
      label: "擔心型",
      emoji: "😰",
      color: "bg-yellow-100 text-yellow-800 border-yellow-300",
      bgColor: "bg-yellow-50",
    },
  };

  const info = personalityInfo[personality];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", bounce: 0.4 }}
      className="inline-flex"
    >
      <Badge
        variant="outline"
        className={`gap-1.5 px-3 py-1 text-sm font-medium ${info.color}`}
      >
        <span className="text-base">{info.emoji}</span>
        {info.label}
      </Badge>
    </motion.div>
  );
}
