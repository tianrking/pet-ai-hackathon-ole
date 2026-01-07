import type { Metadata } from "next";
import { Inter, Cinzel, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "萌寵審判庭 | Pet Court",
  description:
    "當毛孩子犯錯，我們需要一個公正的判決——和一個有趣的藉口。一個結合 AI 視覺分析、生成式文本與語音合成的創意應用。",
  keywords: ["pet", "court", "AI", "寵物", "審判庭", "法庭", "有趣"],
  authors: [{ name: "Pet Court Team" }],
  openGraph: {
    title: "萌寵審判庭 | Pet Court",
    description:
      "當毛孩子犯錯，我們需要一個公正的判決——和一個有趣的藉口。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" className={`${inter.variable} ${cinzel.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <div className="court-texture min-h-screen">{children}</div>
      </body>
    </html>
  );
}
