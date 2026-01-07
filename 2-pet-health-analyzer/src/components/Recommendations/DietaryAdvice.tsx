"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UtensilsCrossed, Apple, Ban, Pill, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface FoodItem {
  name: string;
  reason: string;
  alternatives?: string[];
}

interface DietaryAdviceProps {
  avoid: FoodItem[];
  recommend: FoodItem[];
  supplements?: string[];
  onAddToShoppingList?: () => void;
}

export function DietaryAdvice({
  avoid,
  recommend,
  supplements,
  onAddToShoppingList,
}: DietaryAdviceProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5 text-primary" />
          飲食調整建議
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Avoid Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
              <Ban className="w-4 h-4 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900">暫時避免</h3>
          </div>

          <div className="space-y-2">
            {avoid.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-red-50 border border-red-200 rounded-lg"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 mb-1">{item.name}</div>
                    <div className="text-sm text-gray-600">{item.reason}</div>

                    {item.alternatives && item.alternatives.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.alternatives.map((alt) => (
                          <Badge key={alt} variant="outline" className="text-xs">
                            → {alt}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <Ban className="w-5 h-5 text-red-500 flex-shrink-0" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommend Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
              <Apple className="w-4 h-4 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">推薦更換為</h3>
          </div>

          <div className="space-y-2">
            {recommend.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="p-3 bg-green-50 border border-green-200 rounded-lg"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 mb-1">{item.name}</div>
                    <div className="text-sm text-gray-600">{item.reason}</div>
                  </div>
                  <Apple className="w-5 h-5 text-green-500 flex-shrink-0" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Supplements Section */}
        {supplements && supplements.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                <Pill className="w-4 h-4 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">補充建議</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {supplements.map((supplement, index) => (
                <motion.div
                  key={supplement}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.6 }}
                >
                  <Badge
                    variant="secondary"
                    className="px-3 py-1.5 text-sm gap-1.5 bg-purple-100 text-purple-800 hover:bg-purple-200"
                  >
                    <Pill className="w-3 h-3" />
                    {supplement}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Shopping List Button */}
        {onAddToShoppingList && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Button
              variant="outline"
              className="w-full gap-2"
              onClick={onAddToShoppingList}
            >
              <ShoppingCart className="w-4 h-4" />
              添加到購物清單
            </Button>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
