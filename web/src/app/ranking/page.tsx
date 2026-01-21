"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  Building2,
  MapPin,
  TrendingUp,
  Trophy,
  Flame,
  Users,
} from "lucide-react";

interface Company {
  id: string;
  name: string;
  industry: { name: string } | null;
  city: string | null;
  dangerScore: number;
  blockCount: number;
  reviewCount: number;
}

interface Industry {
  id: string;
  name: string;
  slug: string;
}

function getDangerLevel(score: number) {
  if (score <= 20) return { label: "安全", class: "bg-green-500" };
  if (score <= 40) return { label: "低風險", class: "bg-blue-500" };
  if (score <= 60) return { label: "中等風險", class: "bg-yellow-500" };
  if (score <= 80) return { label: "高風險", class: "bg-orange-500" };
  return { label: "極高風險", class: "bg-red-500" };
}

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) {
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-100 text-yellow-600">
        <Trophy className="h-5 w-5" />
      </div>
    );
  }
  if (rank === 2) {
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600">
        <span className="font-bold">2</span>
      </div>
    );
  }
  if (rank === 3) {
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 text-orange-600">
        <span className="font-bold">3</span>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground">
      <span className="font-bold">{rank}</span>
    </div>
  );
}

export default function RankingPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");
  const [rankingType, setRankingType] = useState("danger");

  useEffect(() => {
    fetchRankings();
  }, [selectedIndustry, selectedCity, rankingType]);

  const fetchRankings = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedIndustry !== "all") params.set("industry", selectedIndustry);
      if (selectedCity !== "all") params.set("city", selectedCity);
      params.set("sort", rankingType === "danger" ? "dangerScore" : "blockCount");
      params.set("limit", "50");

      const res = await fetch(`/api/companies?${params}`);
      if (res.ok) {
        const data = await res.json();
        setCompanies(data.companies || []);
      }
    } catch {
      console.error("Failed to fetch rankings");
    } finally {
      setIsLoading(false);
    }
  };

  const cities = ["台北市", "新北市", "桃園市", "台中市", "台南市", "高雄市", "新竹市", "新竹縣"];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-destructive/10 to-background py-12">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="destructive" className="mb-4">
              <Flame className="h-3 w-3 mr-1" />
              地雷預警
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              地雷公司排行榜
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              根據用戶評價與黑名單數據，列出各產業風險最高的公司，
              幫助你在求職時避開地雷
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-destructive">
                  {companies.filter((c) => c.dangerScore > 60).length}
                </div>
                <div className="text-sm text-muted-foreground">高風險公司</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">
                  {companies.reduce((acc, c) => acc + c.blockCount, 0)}
                </div>
                <div className="text-sm text-muted-foreground">總黑名單數</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">
                  {companies.reduce((acc, c) => acc + c.reviewCount, 0)}
                </div>
                <div className="text-sm text-muted-foreground">總評價數</div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters & Rankings */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <Tabs value={rankingType} onValueChange={setRankingType} className="w-full md:w-auto">
                <TabsList>
                  <TabsTrigger value="danger" className="flex items-center gap-1">
                    <AlertTriangle className="h-4 w-4" />
                    地雷指數
                  </TabsTrigger>
                  <TabsTrigger value="blacklist" className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    黑名單數
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="flex gap-2 ml-auto">
                <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="產業別" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部產業</SelectItem>
                    <SelectItem value="tech">科技業</SelectItem>
                    <SelectItem value="finance">金融業</SelectItem>
                    <SelectItem value="manufacturing">製造業</SelectItem>
                    <SelectItem value="service">服務業</SelectItem>
                    <SelectItem value="retail">零售業</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="地區" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">全部地區</SelectItem>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Ranking List */}
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <Skeleton className="h-12 w-12 rounded-lg" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-5 w-48" />
                          <Skeleton className="h-4 w-32" />
                        </div>
                        <Skeleton className="h-8 w-24" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : companies.length > 0 ? (
              <div className="space-y-3">
                {companies
                  .sort((a, b) =>
                    rankingType === "danger"
                      ? b.dangerScore - a.dangerScore
                      : b.blockCount - a.blockCount
                  )
                  .map((company, index) => {
                    const danger = getDangerLevel(company.dangerScore);
                    return (
                      <Link key={company.id} href={`/companies/${company.id}`}>
                        <Card className="hover:shadow-md transition-shadow cursor-pointer">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                              <RankBadge rank={index + 1} />
                              <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                                <Building2 className="h-6 w-6 text-muted-foreground" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold truncate">{company.name}</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <span>{company.industry?.name || "未分類"}</span>
                                  {company.city && (
                                    <>
                                      <span>·</span>
                                      <span className="flex items-center gap-1">
                                        <MapPin className="h-3 w-3" />
                                        {company.city}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className={`${danger.class} text-white`}>
                                  <AlertTriangle className="h-3 w-3 mr-1" />
                                  {Math.round(company.dangerScore)}
                                </Badge>
                                <div className="text-xs text-muted-foreground mt-1">
                                  {company.blockCount} 人黑名單 · {company.reviewCount} 評價
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <TrendingUp className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">尚無排行資料</h3>
                  <p className="text-muted-foreground">
                    目前沒有符合條件的公司資料
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        {/* Info Section */}
        <section className="py-12 bg-muted/50">
          <div className="container mx-auto px-4">
            <Card>
              <CardHeader>
                <CardTitle>關於地雷指數</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  地雷指數是根據多種因素計算出的綜合風險評估分數，範圍從 0 到 100。
                  分數越高，代表該公司被員工反映的問題越多。
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">計算因素包括：</h4>
                    <ul className="list-disc list-inside space-y-1">
                      <li>負面評價比例與內容</li>
                      <li>被加入黑名單的次數</li>
                      <li>反映的問題類型（如霸凌、壓榨等）</li>
                      <li>評價的整體評分</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2">分級標準：</h4>
                    <ul className="space-y-1">
                      <li><span className="text-green-600 font-medium">0-20：</span>安全</li>
                      <li><span className="text-blue-600 font-medium">21-40：</span>低風險</li>
                      <li><span className="text-yellow-600 font-medium">41-60：</span>中等風險</li>
                      <li><span className="text-orange-600 font-medium">61-80：</span>高風險</li>
                      <li><span className="text-red-600 font-medium">81-100：</span>極高風險</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
