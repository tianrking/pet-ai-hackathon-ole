'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface NutritionInfoProps {
  benefits: string[];
}

export function NutritionInfo({ benefits }: NutritionInfoProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-6 mb-6 border border-neutral-200"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1 }}
    >
      <h3 className="font-serif text-xl text-michelin-brown font-bold mb-4 flex items-center gap-2">
        <Heart className="w-5 h-5 text-michelin-gold" />
        營養益處
      </h3>
      <div className="grid grid-cols-1 gap-3">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 bg-michelin-cream rounded-lg"
          >
            <span className="text-michelin-gold text-lg">✓</span>
            <span className="text-neutral-700 text-sm">{benefit}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
