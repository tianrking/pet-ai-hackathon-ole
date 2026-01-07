'use client';

import { motion } from 'framer-motion';
import { Search, Loader2 } from 'lucide-react';

export function AnalyzingOverlay() {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-michelin-black/95 backdrop-blur-sm flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="text-center px-4">
        {/* 動畫圖標 */}
        <motion.div
          className="mb-8"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-24 h-24 mx-auto relative">
            <div className="absolute inset-0 border-4 border-michelin-gold/30 rounded-full" />
            <div className="absolute inset-0 border-4 border-transparent border-t-michelin-gold rounded-full animate-spin" />
            <Search className="absolute inset-0 m-auto w-10 h-10 text-michelin-gold" />
          </div>
        </motion.div>

        {/* 加載文字 */}
        <motion.h2
          className="font-serif text-3xl text-michelin-gold font-bold mb-4"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          米其林評鑒中...
        </motion.h2>

        {/* 分析步驟 */}
        <div className="space-y-3 max-w-md mx-auto">
          {[
            '🔍 識別食物成分',
            '📚 分析安全性',
            '✨ 生成評論',
          ].map((step, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-3 text-neutral-400"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.3 }}
            >
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">{step}</span>
            </motion.div>
          ))}
        </div>

        {/* 進度條 */}
        <div className="mt-8 w-64 mx-auto">
          <div className="h-1 bg-neutral-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-michelin-gold/50 to-michelin-gold"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
