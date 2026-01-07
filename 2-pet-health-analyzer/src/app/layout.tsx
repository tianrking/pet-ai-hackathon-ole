import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "寵物健康分析器 | Pet Health Analyzer",
  description: "AI 驅動的寵物健康診斷應用，通過分析排泄物、皮膚、嘔吐物等，提供即時健康評估與專業建議。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
