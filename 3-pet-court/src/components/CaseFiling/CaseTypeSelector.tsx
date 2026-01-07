"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CaseType, CaseTypeConfig } from "@/types";
import { CASE_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  Bone,
  Scissors,
  Trash2,
  Droplet,
  Package,
  DoorOpen,
  HelpCircle,
} from "lucide-react";

interface CaseTypeSelectorProps {
  selectedType: CaseType | null;
  onTypeSelect: (type: CaseType) => void;
  className?: string;
}

const iconMap = {
  Bone,
  Scissors,
  Trash2,
  Droplet,
  Package,
  DoorOpen,
  HelpCircle,
};

export function CaseTypeSelector({
  selectedType,
  onTypeSelect,
  className,
}: CaseTypeSelectorProps) {
  const [hoveredType, setHoveredType] = useState<CaseType | null>(null);

  return (
    <div className={cn("w-full", className)}>
      <h3 className="font-cour text-2xl text-court-gold text-center mb-6">
        選擇案件類型
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {CASE_TYPES.map((caseType, index) => {
          const Icon = iconMap[caseType.icon as keyof typeof iconMap];
          const isSelected = selectedType === caseType.type;
          const isHovered = hoveredType === caseType.type;

          return (
            <motion.button
              key={caseType.type}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onTypeSelect(caseType.type)}
              onMouseEnter={() => setHoveredType(caseType.type)}
              onMouseLeave={() => setHoveredType(null)}
              className={cn(
                "relative p-6 rounded-xl border-2 transition-all duration-300",
                "bg-court-robe/60 backdrop-blur-sm",
                isSelected
                  ? "border-court-gold shadow-lg gold-glow"
                  : "border-court-gold/30 hover:border-court-gold/60",
                "hover:scale-105 active:scale-95"
              )}
              style={{
                borderColor: isSelected ? caseType.color : undefined,
              }}
            >
              {/* Background glow on hover */}
              {isHovered && !isSelected && (
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-20"
                  style={{ backgroundColor: caseType.color }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.2 }}
                  exit={{ opacity: 0 }}
                />
              )}

              {/* Emoji */}
              <div className="text-4xl mb-3">{caseType.emoji}</div>

              {/* Icon */}
              {Icon && (
                <div className="mb-2">
                  <Icon
                    className="w-6 h-6 mx-auto"
                    style={{ color: caseType.color }}
                  />
                </div>
              )}

              {/* Label */}
              <div
                className={cn(
                  "font-semibold text-sm mb-1",
                  isSelected ? "text-court-gold" : "text-court-gold-light"
                )}
              >
                {caseType.label}
              </div>

              {/* Description */}
              <div className="text-xs text-court-gold-light/70">
                {caseType.description}
              </div>

              {/* Selected Indicator */}
              {isSelected && (
                <motion.div
                  className="absolute top-2 right-2 w-4 h-4 bg-court-gold rounded-full"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Subcategories */}
      {selectedType && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-6"
        >
          <div className="court-card">
            <h4 className="font-cour text-lg text-court-gold mb-3">
              具體類型
            </h4>
            <div className="flex flex-wrap gap-2">
              {CASE_TYPES.find((t) => t.type === selectedType)?.subcategories.map(
                (sub) => (
                  <button
                    key={sub}
                    className="px-4 py-2 bg-court-wood/50 rounded-full text-court-gold-light text-sm hover:bg-court-wood transition-colors"
                  >
                    {sub}
                  </button>
                )
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
