'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Skull, Phone, X, Info } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function DangerAlert() {
  const { analysisResult, resetAnalysis } = useAppStore();

  if (!analysisResult || analysisResult.isSafe) return null;

  const getDangerBadgeColor = (level: string) => {
    switch (level) {
      case 'critical': return 'danger';
      case 'high': return 'danger';
      case 'moderate': return 'warning';
      default: return 'warning';
    }
  };

  const getDangerText = (level: string) => {
    switch (level) {
      case 'critical': return '致命級';
      case 'high': return '高危級';
      case 'moderate': return '注意級';
      default: return '危險';
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-danger-primary flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 20 }}
      >
        {/* 關閉按鈕 */}
        <button
          onClick={resetAnalysis}
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 transition"
        >
          <X size={24} />
        </button>

        {/* 頭部警告 */}
        <div className="p-8 text-center border-b border-neutral-100">
          <motion.div
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 0.5, repeat: 2, repeatDelay: 1 }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 mx-auto bg-danger-secondary rounded-full flex items-center justify-center">
              <AlertTriangle className="w-10 h-10 text-danger-primary" />
            </div>
          </motion.div>

          <h2 className="text-3xl font-serif text-danger-primary font-bold mb-2">
            危險警報
          </h2>
          <p className="text-neutral-600">請立即停止餵食！</p>
        </div>

        {/* 食物信息 */}
        <div className="p-6 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-neutral-500 mb-1">檢測食物</p>
              <p className="text-2xl font-bold text-neutral-900">{analysisResult.foodName}</p>
            </div>
            <Badge variant={getDangerBadgeColor(analysisResult.dangerLevel)}>
              {getDangerText(analysisResult.dangerLevel)}
            </Badge>
          </div>

          <div className="bg-danger-secondary rounded-xl p-4">
            <p className="text-sm text-danger-primary font-semibold">
              AI 判定信心度：{(analysisResult.confidence * 100).toFixed(0)}%
            </p>
          </div>
        </div>

        {/* 毒性分析 */}
        <div className="p-6 border-b border-neutral-100">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2 text-neutral-900">
            <Skull className="w-5 h-5 text-danger-primary" />
            毒性分析
          </h3>
          <ul className="space-y-3">
            {analysisResult.toxicReasons?.map((reason, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-danger-primary mt-0.5">•</span>
                <span className="text-neutral-700">{reason}</span>
              </li>
            ))}
            {analysisResult.lethalDose && (
              <li className="flex items-start gap-3 bg-danger-secondary rounded-lg p-3">
                <span className="text-danger-primary">⚠️</span>
                <span className="text-danger-primary font-semibold">{analysisResult.lethalDose}</span>
              </li>
            )}
          </ul>
        </div>

        {/* 症狀列表 */}
        {analysisResult.symptoms && (
          <div className="p-6 border-b border-neutral-100">
            <h3 className="font-semibold text-lg mb-4 text-neutral-900">常見症狀</h3>
            <div className="grid grid-cols-1 gap-2">
              {analysisResult.symptoms.map((symptom, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-danger-primary rounded-full flex-shrink-0" />
                  <span className="text-neutral-700 text-sm">{symptom}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 緊急聯繫方式 */}
        <div className="p-6 bg-neutral-50">
          <div className="bg-white rounded-xl p-4 border-2 border-danger-primary/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-danger-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-danger-primary" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-neutral-900 mb-1">動物緊急醫療專線</p>
                <p className="text-danger-primary text-xl font-bold">(02) 2331-5600</p>
                <p className="text-xs text-neutral-500 mt-1">台灣地區 24 小時服務</p>
              </div>
            </div>
          </div>
        </div>

        {/* 操作按鈕 */}
        <div className="p-6 flex gap-3">
          <Button
            variant="outline"
            onClick={resetAnalysis}
            className="flex-1"
          >
            我知道了
          </Button>
          <Button
            variant="danger"
            className="flex-1 flex items-center gap-2"
          >
            <Info size={18} />
            了解更多
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
