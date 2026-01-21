import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "WELL DONE - 職場避雷平台",
    template: "%s | WELL DONE",
  },
  description: "讓求職者遠離地雷公司的匿名評價平台，提供公司評價、地雷指數、AI 履歷助理等功能",
  keywords: ["求職", "公司評價", "職場", "履歷", "地雷公司", "面試"],
  authors: [{ name: "WELL DONE Team" }],
  openGraph: {
    title: "WELL DONE - 職場避雷平台",
    description: "讓求職者遠離地雷公司的匿名評價平台",
    type: "website",
    locale: "zh_TW",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
