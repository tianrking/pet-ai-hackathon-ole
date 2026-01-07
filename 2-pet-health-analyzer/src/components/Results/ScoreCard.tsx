"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ScoreCardProps {
  score: number;
  label: string;
  icon: string;
  color?: string;
  delay?: number;
}

export function ScoreCard({ score, label, icon, color = "bg-healthy", delay = 0 }: ScoreCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", bounce: 0.4 }}
    >
      <Card className="overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            {/* Icon */}
            <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center text-2xl", color)}>
              {icon}
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {score}
              </div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className={cn("h-full", color)}
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ delay: delay + 0.2, duration: 0.8 }}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
