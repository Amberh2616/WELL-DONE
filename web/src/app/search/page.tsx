"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Building2, MapPin, Users, AlertTriangle } from "lucide-react";

interface Company {
  id: string;
  name: string;
  industryId: string | null;
  industry: { name: string } | null;
  size: string | null;
  city: string | null;
  dangerScore: number;
  reviewCount: number;
  avgRating: number | null;
}

function getDangerLevel(score: number) {
  if (score <= 20) return { label: "安全", class: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" };
  if (score <= 40) return { label: "低風險", class: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" };
  if (score <= 60) return { label: "中等風險", class: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300" };
  if (score <= 80) return { label: "高風險", class: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300" };
  return { label: "極高風險", class: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300" };
}

function getSizeLabel(size: string | null) {
  const sizeMap: Record<string, string> = {
    TINY: "1-10 人",
    SMALL: "11-50 人",
    MEDIUM: "51-200 人",
    LARGE: "201-1000 人",
    ENTERPRISE: "1000+ 人",
  };
  return size ? sizeMap[size] || size : "未知";
}

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortBy, setSortBy] = useState("relevance");

  const searchCompanies = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setCompanies([]);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (res.ok) {
        const data = await res.json();
        setCompanies(data.companies || []);
      }
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setQuery(q);
      searchCompanies(q);
    }
  }, [searchParams, searchCompanies]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      searchCompanies(query);
    }
  };

  const sortedCompanies = [...companies].sort((a, b) => {
    switch (sortBy) {
      case "danger-high":
        return b.dangerScore - a.dangerScore;
      case "danger-low":
        return a.dangerScore - b.dangerScore;
      case "reviews":
        return b.reviewCount - a.reviewCount;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Search Header */}
        <section className="bg-muted/50 py-8">
          <div className="container mx-auto px-4">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜尋公司名稱或統一編號..."
                  className="pl-12 pr-24 h-14 text-lg rounded-full"
                />
                <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full">
                  搜尋
                </Button>
              </div>
            </form>
          </div>
        </section>

        {/* Results */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            {searchParams.get("q") && (
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  搜尋「{searchParams.get("q")}」找到 {companies.length} 間公司
                </p>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="排序方式" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">相關性</SelectItem>
                    <SelectItem value="danger-high">地雷指數高到低</SelectItem>
                    <SelectItem value="danger-low">地雷指數低到高</SelectItem>
                    <SelectItem value="reviews">評價數量</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Skeleton className="h-16 w-16 rounded-lg" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-6 w-48" />
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-4 w-64" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : sortedCompanies.length > 0 ? (
              <div className="space-y-4">
                {sortedCompanies.map((company) => {
                  const danger = getDangerLevel(company.dangerScore);
                  return (
                    <Link key={company.id} href={`/companies/${company.id}`}>
                      <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center">
                              <Building2 className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="text-lg font-semibold">{company.name}</h3>
                                  <p className="text-sm text-muted-foreground">
                                    {company.industry?.name || "未分類"}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className={danger.class}>
                                    <AlertTriangle className="h-3 w-3 mr-1" />
                                    {Math.round(company.dangerScore)} - {danger.label}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                                {company.city && (
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-4 w-4" />
                                    {company.city}
                                  </span>
                                )}
                                <span className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  {getSizeLabel(company.size)}
                                </span>
                                <span>{company.reviewCount} 則評價</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            ) : searchParams.get("q") ? (
              <div className="text-center py-12">
                <Building2 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">找不到相關公司</h3>
                <p className="text-muted-foreground">
                  試試看其他關鍵字，或者
                  <Link href="#" className="text-primary hover:underline ml-1">
                    新增這間公司
                  </Link>
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">搜尋公司</h3>
                <p className="text-muted-foreground">輸入公司名稱或統一編號開始搜尋</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
