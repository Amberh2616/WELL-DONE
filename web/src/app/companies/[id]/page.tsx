"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  Building2,
  MapPin,
  Users,
  Globe,
  Calendar,
  AlertTriangle,
  Star,
  ThumbsUp,
  ThumbsDown,
  Flag,
  TrendingUp,
  Briefcase,
  DollarSign,
  Heart,
  Sprout,
} from "lucide-react";

interface Company {
  id: string;
  name: string;
  taxId: string | null;
  industry: { name: string } | null;
  size: string | null;
  address: string | null;
  city: string | null;
  website: string | null;
  foundedYear: number | null;
  description: string | null;
  dangerScore: number;
  blockCount: number;
  reviewCount: number;
  avgRating: number | null;
}

interface Review {
  id: string;
  overallRating: number;
  workLifeBalance: number | null;
  management: number | null;
  salary: number | null;
  environment: number | null;
  growth: number | null;
  jobTitle: string | null;
  employmentType: string | null;
  workYearStart: number | null;
  workYearEnd: number | null;
  pros: string;
  cons: string;
  advice: string | null;
  helpfulCount: number;
  createdAt: string;
  user: {
    displayName: string | null;
  };
}

function getDangerLevel(score: number) {
  if (score <= 20) return { label: "安全", class: "bg-green-500", textClass: "text-green-600" };
  if (score <= 40) return { label: "低風險", class: "bg-blue-500", textClass: "text-blue-600" };
  if (score <= 60) return { label: "中等風險", class: "bg-yellow-500", textClass: "text-yellow-600" };
  if (score <= 80) return { label: "高風險", class: "bg-orange-500", textClass: "text-orange-600" };
  return { label: "極高風險", class: "bg-red-500", textClass: "text-red-600" };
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

function getEmploymentTypeLabel(type: string | null) {
  const typeMap: Record<string, string> = {
    FULL_TIME: "全職",
    PART_TIME: "兼職",
    CONTRACT: "約聘",
    INTERN: "實習",
  };
  return type ? typeMap[type] || type : "";
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const sizeClass = size === "lg" ? "h-5 w-5" : "h-4 w-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClass} ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
        />
      ))}
    </div>
  );
}

export default function CompanyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [company, setCompany] = useState<Company | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchCompany();
    fetchReviews();
  }, [resolvedParams.id]);

  const fetchCompany = async () => {
    try {
      const res = await fetch(`/api/companies/${resolvedParams.id}`);
      if (res.ok) {
        const data = await res.json();
        setCompany(data.company);
      } else {
        router.push("/search");
      }
    } catch {
      toast.error("載入公司資料失敗");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await fetch(`/api/reviews?companyId=${resolvedParams.id}`);
      if (res.ok) {
        const data = await res.json();
        setReviews(data.reviews || []);
      }
    } catch {
      console.error("Failed to fetch reviews");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="space-y-6">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-64 w-full rounded-lg" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!company) return null;

  const danger = getDangerLevel(company.dangerScore);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Company Header */}
        <section className="bg-muted/50 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="h-24 w-24 rounded-xl bg-background border flex items-center justify-center">
                <Building2 className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold">{company.name}</h1>
                  <Badge className={`${danger.class} text-white`}>
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    地雷指數 {Math.round(company.dangerScore)}
                  </Badge>
                </div>
                <p className="text-muted-foreground mb-4">
                  {company.industry?.name || "未分類"}
                  {company.taxId && ` · 統編 ${company.taxId}`}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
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
                  {company.foundedYear && (
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      成立於 {company.foundedYear} 年
                    </span>
                  )}
                  {company.website && (
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      <Globe className="h-4 w-4" />
                      官網
                    </a>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Flag className="h-4 w-4 mr-2" />
                  加入黑名單
                </Button>
                <Button>撰寫評價</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="overview">總覽</TabsTrigger>
                <TabsTrigger value="reviews">評價 ({company.reviewCount})</TabsTrigger>
                <TabsTrigger value="salary">薪資</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Danger Score Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5" />
                        地雷指數
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center">
                        <div className={`text-5xl font-bold ${danger.textClass}`}>
                          {Math.round(company.dangerScore)}
                        </div>
                        <div className="text-muted-foreground mt-1">{danger.label}</div>
                        <div className="mt-4 h-3 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full ${danger.class} transition-all`}
                            style={{ width: `${company.dangerScore}%` }}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground mt-4">
                          {company.blockCount} 人將此公司加入黑名單
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Rating Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Star className="h-5 w-5" />
                        整體評分
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center">
                        <div className="text-5xl font-bold">
                          {company.avgRating?.toFixed(1) || "-"}
                        </div>
                        <div className="flex justify-center mt-2">
                          <StarRating rating={company.avgRating || 0} size="lg" />
                        </div>
                        <p className="text-sm text-muted-foreground mt-4">
                          根據 {company.reviewCount} 則評價
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Stats Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        快速統計
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm">
                          <Heart className="h-4 w-4 text-pink-500" />
                          工作生活平衡
                        </span>
                        <span className="font-medium">3.5</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm">
                          <Briefcase className="h-4 w-4 text-blue-500" />
                          管理風格
                        </span>
                        <span className="font-medium">3.2</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm">
                          <DollarSign className="h-4 w-4 text-green-500" />
                          薪資福利
                        </span>
                        <span className="font-medium">3.0</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm">
                          <Sprout className="h-4 w-4 text-emerald-500" />
                          成長機會
                        </span>
                        <span className="font-medium">2.8</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Description */}
                {company.description && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">公司簡介</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{company.description}</p>
                    </CardContent>
                  </Card>
                )}

                {/* Recent Reviews */}
                {reviews.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">最新評價</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {reviews.slice(0, 3).map((review) => (
                        <div key={review.id} className="border-b last:border-0 pb-4 last:pb-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarFallback>
                                  {review.user.displayName?.charAt(0) || "匿"}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">
                                  {review.jobTitle || "匿名用戶"}
                                  {review.employmentType && (
                                    <span className="text-muted-foreground font-normal">
                                      {" "}· {getEmploymentTypeLabel(review.employmentType)}
                                    </span>
                                  )}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {review.workYearStart}
                                  {review.workYearEnd ? ` - ${review.workYearEnd}` : " - 至今"}
                                </div>
                              </div>
                            </div>
                            <StarRating rating={review.overallRating} />
                          </div>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-green-600 font-medium">優點：</span>
                              <span className="text-muted-foreground">{review.pros}</span>
                            </div>
                            <div>
                              <span className="text-red-600 font-medium">缺點：</span>
                              <span className="text-muted-foreground">{review.cons}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                            <button className="flex items-center gap-1 hover:text-foreground">
                              <ThumbsUp className="h-4 w-4" />
                              有幫助 ({review.helpfulCount})
                            </button>
                            <button className="flex items-center gap-1 hover:text-foreground">
                              <ThumbsDown className="h-4 w-4" />
                              沒幫助
                            </button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                {/* Review Filters */}
                <div className="flex items-center gap-4">
                  <Select defaultValue="newest">
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="排序方式" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">最新</SelectItem>
                      <SelectItem value="highest">評分最高</SelectItem>
                      <SelectItem value="lowest">評分最低</SelectItem>
                      <SelectItem value="helpful">最有幫助</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Reviews List */}
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <Card key={review.id}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-12 w-12">
                                <AvatarFallback>
                                  {review.user.displayName?.charAt(0) || "匿"}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">
                                  {review.jobTitle || "匿名用戶"}
                                  {review.employmentType && (
                                    <Badge variant="secondary" className="ml-2">
                                      {getEmploymentTypeLabel(review.employmentType)}
                                    </Badge>
                                  )}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {review.workYearStart}
                                  {review.workYearEnd ? ` - ${review.workYearEnd}` : " - 至今"}
                                  {" · "}
                                  {new Date(review.createdAt).toLocaleDateString("zh-TW")}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <StarRating rating={review.overallRating} size="lg" />
                              <div className="text-2xl font-bold mt-1">{review.overallRating.toFixed(1)}</div>
                            </div>
                          </div>

                          {/* Rating Details */}
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
                            {review.workLifeBalance && (
                              <div className="text-center">
                                <div className="text-xs text-muted-foreground">工作平衡</div>
                                <div className="font-medium">{review.workLifeBalance}</div>
                              </div>
                            )}
                            {review.management && (
                              <div className="text-center">
                                <div className="text-xs text-muted-foreground">管理風格</div>
                                <div className="font-medium">{review.management}</div>
                              </div>
                            )}
                            {review.salary && (
                              <div className="text-center">
                                <div className="text-xs text-muted-foreground">薪資福利</div>
                                <div className="font-medium">{review.salary}</div>
                              </div>
                            )}
                            {review.environment && (
                              <div className="text-center">
                                <div className="text-xs text-muted-foreground">工作環境</div>
                                <div className="font-medium">{review.environment}</div>
                              </div>
                            )}
                            {review.growth && (
                              <div className="text-center">
                                <div className="text-xs text-muted-foreground">成長機會</div>
                                <div className="font-medium">{review.growth}</div>
                              </div>
                            )}
                          </div>

                          {/* Review Content */}
                          <div className="space-y-3">
                            <div>
                              <h4 className="font-medium text-green-600 mb-1">優點</h4>
                              <p className="text-muted-foreground">{review.pros}</p>
                            </div>
                            <div>
                              <h4 className="font-medium text-red-600 mb-1">缺點</h4>
                              <p className="text-muted-foreground">{review.cons}</p>
                            </div>
                            {review.advice && (
                              <div>
                                <h4 className="font-medium text-blue-600 mb-1">給管理層的建議</h4>
                                <p className="text-muted-foreground">{review.advice}</p>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-4 mt-4 pt-4 border-t text-sm">
                            <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                              <ThumbsUp className="h-4 w-4" />
                              有幫助 ({review.helpfulCount})
                            </button>
                            <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                              <ThumbsDown className="h-4 w-4" />
                              沒幫助
                            </button>
                            <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground ml-auto">
                              <Flag className="h-4 w-4" />
                              檢舉
                            </button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">尚無評價</h3>
                      <p className="text-muted-foreground mb-4">成為第一個分享經驗的人</p>
                      <Button>撰寫評價</Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="salary">
                <Card>
                  <CardContent className="py-12 text-center">
                    <DollarSign className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">薪資資訊</h3>
                    <p className="text-muted-foreground mb-4">目前尚無足夠的薪資資料</p>
                    <Button variant="outline">分享你的薪資</Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
