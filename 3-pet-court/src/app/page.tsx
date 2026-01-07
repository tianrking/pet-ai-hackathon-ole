"use client";

import { motion } from "framer-motion";
import { Gavel, Scale, FileText } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        {/* Court Seal */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="mb-8 inline-block"
        >
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 bg-court-gold rounded-full gold-glow animate-pulse-glow"></div>
            <div className="absolute inset-2 bg-court-robe rounded-full flex items-center justify-center">
              <Gavel className="w-16 h-16 text-court-gold" />
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-cour text-5xl md:text-7xl font-bold text-court-gold mb-4"
        >
          萌寵審判庭
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="font-script text-2xl md:text-3xl text-court-gold-light mb-8 italic"
        >
          當毛孩子犯錯，我們需要一個公正的判決
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-court-gold-light/80 text-lg max-w-2xl mx-auto mb-12"
        >
          一個結合 AI 視覺分析、生成式文本的創意應用
          <br />
          將寵物破壞行為轉化為一場有趣的法律庭審體驗
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/court/new">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="court-button flex items-center gap-2 text-lg px-8 py-4"
            >
              <Gavel className="w-6 h-6" />
              提交新案件
            </motion.button>
          </Link>

          <Link href="/cases">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-court-robe/80 backdrop-blur-sm text-court-gold font-semibold px-8 py-4 rounded-lg border-2 border-court-gold hover:bg-court-robe transition-all flex items-center gap-2"
            >
              <FileText className="w-6 h-6" />
              查看歷史案例
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="mt-20 max-w-6xl w-full"
      >
        <h2 className="font-cour text-3xl text-court-gold text-center mb-12">
          如何使用
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              step: "1",
              icon: "📸",
              title: "上傳證據",
              description: "拍攝或上傳「犯罪現場」照片",
            },
            {
              step: "2",
              icon: "🔍",
              title: "AI 分析",
              description: "AI 法官分析破壞程度和動機",
            },
            {
              step: "3",
              icon: "🎤",
              title: "辯護律師",
              description: "AI 生成幽默辯護詞",
            },
            {
              step: "4",
              icon: "⚖️",
              title: "公正判決",
              description: "獲得判決和專業訓練建議",
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + index * 0.1 }}
              className="court-card text-center"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <div className="text-court-gold/60 text-sm font-cour mb-2">
                STEP {feature.step}
              </div>
              <h3 className="text-xl font-semibold text-court-gold mb-2">
                {feature.title}
              </h3>
              <p className="text-court-gold-light/70 text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-20 text-center text-court-gold/60 text-sm"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Scale className="w-4 h-4" />
          <span className="font-cour">Pet Court © 2024</span>
        </div>
        <p>Every pet deserves a fair trial 🐾</p>
      </motion.footer>
    </div>
  );
}
