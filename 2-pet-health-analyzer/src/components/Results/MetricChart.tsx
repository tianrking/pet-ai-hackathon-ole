"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricChartProps {
  metrics: {
    name: string;
    value: number;
    max: number;
    color: string;
    icon?: string;
  }[];
}

export function MetricChart({ metrics }: MetricChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>詳細分析指標</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {metrics.map((metric, index) => {
            const percentage = (metric.value / metric.max) * 100;

            return (
              <motion.div
                key={metric.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                {/* Label Row */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    {metric.icon && <span>{metric.icon}</span>}
                    <span className="font-medium text-gray-900">{metric.name}</span>
                  </div>
                  <span className="text-gray-600">
                    {metric.value} / {metric.max}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ delay: index * 0.1 + 0.2, duration: 0.8, ease: "easeOut" }}
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      metric.color
                    )}
                  />

                  {/* Percentage Label Inside Bar */}
                  {percentage > 10 && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                      className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white drop-shadow"
                    >
                      {Math.round(percentage)}%
                    </motion.span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center gap-6 text-xs text-gray-600">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span>優秀 (90+)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span>良好 (75-89)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span>需要關注 (60-74)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span>建議就醫 (&lt;60)</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
