'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import type { MichelinReview } from '@/types';

interface FoodReviewProps {
  review: MichelinReview;
}

export function FoodReview({ review }: FoodReviewProps) {
  return (
    <motion.div
      className="bg-michelin-cream rounded-2xl p-6 mb-6 border-2 border-michelin-gold/20"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8 }}
    >
      {/* 菜名 */}
      <div className="flex items-start gap-3 mb-4">
        <Quote className="w-6 h-6 text-michelin-gold flex-shrink-0 mt-1" />
        <div>
          <p className="font-serif text-xl text-michelin-brown font-bold mb-2">
            {review.dishName}
          </p>
          <p className="text-neutral-700 leading-relaxed italic">
            {review.review}
          </p>
        </div>
      </div>

      {/* 營養亮點 */}
      <div className="bg-white rounded-xl p-4 border border-michelin-gold/10">
        <p className="text-sm text-michelin-brown">
          <span className="font-semibold">📊 營養亮點：</span>
          {review.nutritionalHighlight}
        </p>
      </div>
    </motion.div>
  );
}
