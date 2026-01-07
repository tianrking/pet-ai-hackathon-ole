// =====================================================
// PET CSI SCANNER - 根布局組件
// 設置全局樣式、字體和元數據
// =====================================================

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';

/**
 * 應用程式元數據
 */
export const metadata: Metadata = {
  title: 'Pet CSI Scanner - Chaos Scene Investigation',
  description: '預判它的預判。出門前掃一掃，保住你的限量版手辦。',
  keywords: ['pet', 'CSI', 'scanner', 'AI', 'vision', 'hazard detection'],
  authors: [{ name: 'Pet CSI Team' }],
  openGraph: {
    title: 'Pet CSI Scanner',
    description: 'AI-powered pet hazard detection for your home',
    type: 'website',
  },
};

/**
 * 字體配置
 * 使用 Share Tech Mono 作為主要字體（在 globals.css 中導入）
 */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

/**
 * 根布局組件
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <head>
        {/* 添加額外的 meta 標籤 */}
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {/* 主應用容器 */}
        <div className="min-h-screen bg-cyber-black grid-background">
          {/* 應用內容 */}
          {children}
        </div>

        {/* 可選：背景裝飾元素 */}
        <div className="fixed inset-0 pointer-events-none -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-black/50 to-cyber-black" />
        </div>
      </body>
    </html>
  );
}
