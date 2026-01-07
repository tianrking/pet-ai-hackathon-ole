'use client';

import { motion } from 'framer-motion';
import { Sparkles, Share2, ArrowLeft } from 'lucide-react';
import { useAppStore } from '@/stores/appStore';
import { Button } from '@/components/ui/button';
import { StarRating } from './StarRating';
import { FoodReview } from './FoodReview';
import { NutritionInfo } from './NutritionInfo';

export function MichelinCard() {
  const { analysisResult, resetAnalysis } = useAppStore();

  if (!analysisResult || !analysisResult.isSafe) return null;

  return (
    <motion.div
      className="min-h-screen bg-michelin-black py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto max-w-2xl px-4">
        {/* 返回按鈕 */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="mb-6"
        >
          <Button
            variant="ghost"
            onClick={resetAnalysis}
            className="text-white hover:text-michelin-gold"
          >
            <ArrowLeft size={20} className="mr-2" />
            返回
          </Button>
        </motion.div>

        {/* 頂部徽章 */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 bg-michelin-gold/10 border-2 border-michelin-gold rounded-full"
            animate={{
              boxShadow: [
                '0 0 20px rgba(255, 215, 0, 0.3)',
                '0 0 40px rgba(255, 215, 0, 0.6)',
                '0 0 20px rgba(255, 215, 0, 0.3)'
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-5 h-5 text-michelin-gold" />
            <span className="text-michelin-gold font-serif text-lg">
              MICHELIN APPROVED
            </span>
            <Sparkles className="w-5 h-5 text-michelin-gold" />
          </motion.div>
        </motion.div>

        {/* 星級評分 */}
        {analysisResult.michelinReview && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="text-center mb-8"
          >
            <StarRating stars={analysisResult.michelinReview.stars} />
          </motion.div>
        )}

        {/* AI 生成圖像佔位 */}
        <motion.div
          className="relative aspect-square bg-michelin-cream rounded-3xl overflow-hidden shadow-2xl mb-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {analysisResult.generatedImageUrl ? (
            <img
              src={analysisResult.generatedImageUrl}
              alt="AI 生成的寵物用餐圖"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-michelin-gold/20 to-michelin-brown/20">
              <div className="text-6xl mb-4">🐾</div>
              <p className="font-serif text-xl text-michelin-brown font-bold text-center px-4">
                {analysisResult.foodName}
              </p>
              <p className="text-sm text-neutral-500 mt-2">米其林三星認證</p>
            </div>
          )}

          {/* 米其林標誌水印 */}
          <div className="absolute bottom-4 right-4 bg-michelin-gold/90 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="font-serif text-michelin-black text-sm font-bold">MICHELIN ⭐</span>
          </div>
        </motion.div>

        {/* 美食評論 */}
        {analysisResult.michelinReview && (
          <FoodReview review={analysisResult.michelinReview} />
        )}

        {/* 營養信息 */}
        {analysisResult.nutritionalBenefits && (
          <NutritionInfo benefits={analysisResult.nutritionalBenefits} />
        )}

        {/* 品嚐建議 */}
        {analysisResult.michelinReview?.servingSuggestion && (
          <motion.div
            className="bg-michelin-cream rounded-2xl p-6 mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <h3 className="font-serif text-xl text-michelin-brown mb-3 flex items-center gap-2">
              💡 品嚐建議
            </h3>
            <p className="text-neutral-700 leading-relaxed">
              {analysisResult.michelinReview.servingSuggestion}
            </p>
            {analysisResult.portionRecommendation && (
              <p className="mt-3 text-sm text-neutral-500 bg-white/50 rounded-lg p-3">
                <span className="font-semibold">推薦分量：</span>
                {analysisResult.portionRecommendation}
              </p>
            )}
          </motion.div>
        )}

        {/* 操作按鈕 */}
        <motion.div
          className="flex gap-3 pb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <Button className="flex-1 py-4 text-base flex items-center justify-center gap-2">
            <Share2 size={20} />
            分享美味
          </Button>
          <Button
            variant="outline"
            onClick={resetAnalysis}
            className="flex-1 py-4 text-base border-michelin-gold text-white hover:bg-michelin-gold/10"
          >
            再來一單
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
