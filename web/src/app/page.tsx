"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Shield, FileText, Bot, TrendingUp } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-4">
              求職前必看
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              讓你遠離<span className="text-destructive">地雷公司</span>
              <br />
              的求職好幫手
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              WELL DONE 提供匿名公司評價、地雷指數分析、AI 履歷助理，
              幫助你在投遞履歷前了解公司真實狀況
            </p>

            {/* Search Box */}
            <form onSubmit={handleSearch} className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋公司名稱或統一編號..."
                  className="pl-12 pr-4 h-14 text-lg rounded-full shadow-lg"
                />
                <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full" size="sm">
                  搜尋
                </Button>
              </div>
            </form>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary">10,000+</div>
                <div className="text-sm text-muted-foreground">公司資料</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary">50,000+</div>
                <div className="text-sm text-muted-foreground">匿名評價</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-destructive">2,000+</div>
                <div className="text-sm text-muted-foreground">地雷公司</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary">100,000+</div>
                <div className="text-sm text-muted-foreground">用戶</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">為什麼選擇 WELL DONE？</h2>
              <p className="text-muted-foreground">我們提供全方位的求職保護與支援</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-2">
                    <Shield className="h-6 w-6 text-destructive" />
                  </div>
                  <CardTitle className="text-lg">地雷指數</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    獨創 0-100 地雷指數，快速判斷公司風險程度
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">匿名評價</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    真實員工匿名分享，了解公司文化與管理風格
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 rounded-full ai-gradient flex items-center justify-center mb-2">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">AI 履歷助理</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    AI 幫你改寫履歷、生成自介、模擬面試
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 rounded-full bg-warning/10 flex items-center justify-center mb-2">
                    <TrendingUp className="h-6 w-6 text-warning" />
                  </div>
                  <CardTitle className="text-lg">地雷排行</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    各產業地雷公司排名，讓你避開最危險的選擇
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Danger Score Demo */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">地雷指數一目瞭然</h2>
              <p className="text-muted-foreground">直覺的色彩分級，快速判斷風險程度</p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                <span className="font-bold">0-20</span>
                <span>安全</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                <span className="font-bold">21-40</span>
                <span>低風險</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                <span className="font-bold">41-60</span>
                <span>中等風險</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300">
                <span className="font-bold">61-80</span>
                <span>高風險</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 animate-pulse">
                <span className="font-bold">81-100</span>
                <span>極高風險</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">準備好避開地雷了嗎？</h2>
            <p className="text-muted-foreground mb-8">
              立即加入 WELL DONE，保護你的職涯選擇
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                免費註冊
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => router.push("/search")}>
                瀏覽公司
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
