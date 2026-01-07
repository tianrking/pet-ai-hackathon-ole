"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionItem {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  timeframe?: string;
  completed?: boolean;
}

interface ActionPlanProps {
  actions: ActionItem[];
  onToggleComplete?: (id: string) => void;
}

export function ActionPlan({ actions, onToggleComplete }: ActionPlanProps) {
  const priorityConfig = {
    high: {
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      label: "高優先級",
    },
    medium: {
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      label: "中優先級",
    },
    low: {
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      label: "低優先級",
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          行動計劃
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action, index) => {
            const config = priorityConfig[action.priority];

            return (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all",
                  config.borderColor,
                  config.bgColor,
                  action.completed && "opacity-60"
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Checkbox */}
                  <button
                    onClick={() => onToggleComplete?.(action.id)}
                    className={cn(
                      "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                      action.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300 hover:border-green-500"
                    )}
                  >
                    {action.completed && (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                  </button>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4
                        className={cn(
                          "font-semibold",
                          action.completed && "line-through text-gray-500"
                        )}
                      >
                        {action.title}
                      </h4>
                      <span
                        className={cn(
                          "text-xs px-2 py-1 rounded-full font-medium",
                          config.color,
                          config.bgColor
                        )}
                      >
                        {config.label}
                      </span>
                    </div>

                    <p
                      className={cn(
                        "text-sm text-gray-600",
                        action.completed && "line-through"
                      )}
                    >
                      {action.description}
                    </p>

                    {action.timeframe && (
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{action.timeframe}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 pt-6 border-t border-gray-200"
        >
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>完成進度</span>
            <span className="font-medium">
              {actions.filter((a) => a.completed).length} / {actions.length}
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-primary/80"
              initial={{ width: 0 }}
              animate={{
                width: `${(actions.filter((a) => a.completed).length / actions.length) * 100}%`,
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
