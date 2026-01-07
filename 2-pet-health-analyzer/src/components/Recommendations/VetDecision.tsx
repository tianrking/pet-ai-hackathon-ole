"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "components/ui/button";
import { Hospital, Clock, AlertCircle, CheckCircle, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

type VetUrgency = "observe" | "within_24h" | "immediate";

interface VetRecommendationProps {
  urgency: VetUrgency;
  reason: string;
  symptoms?: string[];
  onFindVet?: () => void;
}

export function VetDecision({
  urgency,
  reason,
  symptoms,
  onFindVet,
}: VetRecommendationProps) {
  const urgencyConfig = {
    observe: {
      title: "繼續觀察",
      icon: CheckCircle,
      color: "green",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      iconColor: "text-green-600",
      badgeVariant: "healthy" as const,
      description: "目前情況穩定，請繼續觀察寵物的狀態",
      timeframe: "持續觀察 2-3 天",
    },
    within_24h: {
      title: "24小時內就醫",
      icon: Clock,
      color: "yellow",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      iconColor: "text-yellow-600",
      badgeVariant: "attention" as const,
      description: "建議在24小時內帶寵物就醫檢查",
      timeframe: "盡快安排，不超過24小時",
    },
    immediate: {
      title: "立即就醫",
      icon: AlertCircle,
      color: "red",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      iconColor: "text-red-600",
      badgeVariant: "urgent" as const,
      description: "情況緊急，請立即帶寵物就醫",
      timeframe: "立即就醫，不要拖延",
    },
  };

  const config = urgencyConfig[urgency];
  const Icon = config.icon;

  return (
    <Card className={cn("border-2", config.borderColor)}>
      <CardHeader className={config.bgColor}>
        <CardTitle className="flex items-center gap-3">
          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", config.bgColor)}>
            <Icon className={cn("w-6 h-6", config.iconColor)} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span>需要就醫嗎？</span>
              <Badge variant={config.badgeVariant}>{config.title}</Badge>
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        {/* Urgency Level */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn("p-4 rounded-lg border-2", config.borderColor, config.bgColor)}
        >
          <div className="flex items-start gap-3">
            <Icon className={cn("w-6 h-6 flex-shrink-0 mt-0.5", config.iconColor)} />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-1">
                {config.description}
              </h4>
              <p className="text-sm text-gray-600">{config.timeframe}</p>
            </div>
          </div>
        </motion.div>

        {/* Reason */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Hospital className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">就醫原因</h4>
              <p className="text-sm text-gray-600">{reason}</p>
            </div>
          </div>
        </div>

        {/* Symptoms */}
        {symptoms && symptoms.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 text-sm">注意症狀：</h4>
            <div className="flex flex-wrap gap-2">
              {symptoms.map((symptom, index) => (
                <motion.div
                  key={symptom}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Badge variant="outline" className="gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    {symptom}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Find Vet Button */}
        {onFindVet && urgency !== "observe" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              className={cn(
                "w-full gap-2",
                urgency === "immediate" && "bg-urgent hover:bg-urgent/90"
              )}
              onClick={onFindVet}
            >
              <MapPin className="w-4 h-4" />
              尋找附近獸醫
            </Button>
          </motion.div>
        )}

        {/* Emergency Notice for Immediate */}
        {urgency === "immediate" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="p-4 bg-red-100 border border-red-300 rounded-lg"
          >
            <p className="text-sm text-red-900 font-semibold text-center">
              ⚠️ 緊急情況 - 如果無法聯繫常規獸醫，請前往24小時急診獸醫
            </p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
