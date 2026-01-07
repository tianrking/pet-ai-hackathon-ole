"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { getScoreGrade, getHealthStatusColor, getHealthStatusBgColor, cn } from "@/lib/utils";
import { AlertCircle, TrendingUp, Activity } from "lucide-react";

interface HealthDashboardProps {
  score: number;
  status: "normal" | "attention_needed" | "urgent";
  metrics: {
    name: string;
    value: number;
    max: number;
    icon: string;
  }[];
  problems: {
    severity: "mild" | "moderate" | "severe";
    finding: string;
    description: string;
  }[];
}

export function HealthDashboard({
  score,
  status,
  metrics,
  problems,
}: HealthDashboardProps) {
  const gradeInfo = getScoreGrade(score);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Overall Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className={cn("border-2", getHealthStatusBgColor(status))}>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Score Circle */}
              <div className="relative">
                <motion.div
                  className="w-40 h-40 rounded-full flex items-center justify-center bg-white shadow-xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                >
                  <div className="text-center">
                    <motion.div
                      className="text-6xl font-bold"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      {score}
                    </motion.div>
                    <div className={cn("text-sm font-medium mt-1", gradeInfo.color)}>
                      {gradeInfo.grade}
                    </div>
                  </div>
                </motion.div>

                {/* Floating Icon */}
                <motion.div
                  className="absolute -top-2 -right-2 text-4xl"
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {gradeInfo.icon}
                </motion.div>
              </div>

              {/* Status Info */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  健康診斷報告
                </h2>
                <Badge
                  variant={status === "normal" ? "healthy" : status === "attention_needed" ? "attention" : "urgent"}
                  className="mb-4"
                >
                  {status === "normal" && "健康"}
                  {status === "attention_needed" && "需要關注"}
                  {status === "urgent" && "建議就醫"}
                </Badge>
                <p className="text-gray-600">
                  {status === "normal" && "恭喜！您的寵物健康狀況良好，請繼續保持。"}
                  {status === "attention_needed" && "發現一些需要注意的情況，建議密切觀察並調整飲食。"}
                  {status === "urgent" && "檢測到異常情況，建議盡快就醫檢查。"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-2xl">{metric.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{metric.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span>{metric.value}</span>
                      <span className="text-gray-400">/ {metric.max}</span>
                    </div>
                  </div>
                  <TrendingUp
                    className={cn(
                      "w-5 h-5",
                      metric.value >= 80 ? "text-green-500" : metric.value >= 60 ? "text-yellow-500" : "text-red-500"
                    )}
                  />
                </div>
                <Progress value={(metric.value / metric.max) * 100} className="h-2" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Problems Alert */}
      {problems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" />
                發現的問題
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {problems.map((problem, index) => (
                <Alert
                  key={index}
                  variant={
                    problem.severity === "severe"
                      ? "urgent"
                      : problem.severity === "moderate"
                      ? "attention"
                      : "healthy"
                  }
                >
                  <AlertDescription>
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <div className="font-semibold mb-1">{problem.finding}</div>
                        <div className="text-sm opacity-90">{problem.description}</div>
                      </div>
                      <Badge variant={
                        problem.severity === "severe"
                          ? "urgent"
                          : problem.severity === "moderate"
                          ? "attention"
                          : "healthy"
                      }>
                        {problem.severity === "severe" && "嚴重"}
                        {problem.severity === "moderate" && "中等"}
                        {problem.severity === "mild" && "輕微"}
                      </Badge>
                    </div>
                  </AlertDescription>
                </Alert>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Activity Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-2 text-sm text-gray-500"
      >
        <Activity className="w-4 h-4" />
        <span>分析時間: {new Date().toLocaleString("zh-TW")}</span>
      </motion.div>
    </div>
  );
}
