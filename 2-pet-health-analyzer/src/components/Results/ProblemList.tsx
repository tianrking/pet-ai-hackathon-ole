"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Problem {
  finding: string;
  severity: "mild" | "moderate" | "severe";
  description: string;
  possibleCauses?: string[];
}

interface ProblemListProps {
  problems: Problem[];
}

export function ProblemList({ problems }: ProblemListProps) {
  if (problems.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 text-4xl mb-4"
          >
            ✨
          </motion.div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            未發現明顯問題
          </h3>
          <p className="text-gray-600">
            您的寵物健康狀況良好，請繼續保持！
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          發現的問題 ({problems.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <AnimatePresence>
            {problems.map((problem, index) => (
              <motion.div
                key={problem.finding}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all hover:shadow-md",
                  problem.severity === "severe" && "border-red-200 bg-red-50",
                  problem.severity === "moderate" && "border-orange-200 bg-orange-50",
                  problem.severity === "mild" && "border-yellow-200 bg-yellow-50"
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <div
                    className={cn(
                      "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center",
                      problem.severity === "severe" && "bg-red-100",
                      problem.severity === "moderate" && "bg-orange-100",
                      problem.severity === "mild" && "bg-yellow-100"
                    )}
                  >
                    {problem.severity === "severe" && <XCircle className="w-5 h-5 text-red-600" />}
                    {problem.severity === "moderate" && <AlertTriangle className="w-5 h-5 text-orange-600" />}
                    {problem.severity === "mild" && <Info className="w-5 h-5 text-yellow-600" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900">{problem.finding}</h4>
                      <Badge
                        variant={problem.severity === "severe" ? "urgent" : problem.severity === "moderate" ? "attention" : "healthy"}
                        className="flex-shrink-0"
                      >
                        {problem.severity === "severe" && "嚴重"}
                        {problem.severity === "moderate" && "中等"}
                        {problem.severity === "mild" && "輕微"}
                      </Badge>
                    </div>

                    <p className="text-sm text-gray-700 mb-2">{problem.description}</p>

                    {problem.possibleCauses && problem.possibleCauses.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-xs font-medium text-gray-600 mb-1.5">可能原因：</p>
                        <ul className="space-y-1">
                          {problem.possibleCauses.map((cause, idx) => (
                            <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                              <span className="text-primary">•</span>
                              <span>{cause}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
