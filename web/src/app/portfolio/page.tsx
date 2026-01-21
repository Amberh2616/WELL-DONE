"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Briefcase,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Image as ImageIcon,
  Code,
  FileText,
  Video,
  Camera,
  Megaphone,
  MoreHorizontal,
  Eye,
  Calendar,
  Loader2,
  Upload,
  Link as LinkIcon,
} from "lucide-react";

interface Portfolio {
  id: string;
  title: string;
  description: string | null;
  category: string;
  fileUrl: string | null;
  externalUrl: string | null;
  thumbnailUrl: string | null;
  projectRole: string | null;
  technologies: string[];
  projectDate: string | null;
  viewCount: number;
  isPublic: boolean;
}

const categoryIcons: Record<string, React.ReactNode> = {
  DESIGN: <ImageIcon className="h-5 w-5" />,
  DEVELOPMENT: <Code className="h-5 w-5" />,
  WRITING: <FileText className="h-5 w-5" />,
  VIDEO: <Video className="h-5 w-5" />,
  PHOTOGRAPHY: <Camera className="h-5 w-5" />,
  MARKETING: <Megaphone className="h-5 w-5" />,
  OTHER: <MoreHorizontal className="h-5 w-5" />,
};

const categoryLabels: Record<string, string> = {
  DESIGN: "設計",
  DEVELOPMENT: "開發",
  WRITING: "寫作",
  VIDEO: "影片",
  PHOTOGRAPHY: "攝影",
  MARKETING: "行銷",
  OTHER: "其他",
};

function formatDate(date: string | null) {
  if (!date) return "";
  return new Date(date).toLocaleDateString("zh-TW", { year: "numeric", month: "short" });
}

export default function PortfolioPage() {
  const router = useRouter();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [editingPortfolio, setEditingPortfolio] = useState<Portfolio | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "DEVELOPMENT",
    externalUrl: "",
    projectRole: "",
    technologies: [] as string[],
    projectDate: "",
    isPublic: true,
  });
  const [newTech, setNewTech] = useState("");

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        setIsLoggedIn(true);
        fetchPortfolios();
      } else {
        setIsLoggedIn(false);
        setIsLoading(false);
      }
    } catch {
      setIsLoggedIn(false);
      setIsLoading(false);
    }
  };

  const fetchPortfolios = async () => {
    try {
      const res = await fetch("/api/portfolio");
      if (res.ok) {
        const data = await res.json();
        setPortfolios(data.portfolios || []);
      }
    } catch {
      toast.error("載入作品集失敗");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.title.trim()) {
      toast.error("請輸入作品標題");
      return;
    }

    setIsSaving(true);
    try {
      const method = editingPortfolio ? "PUT" : "POST";
      const body = editingPortfolio
        ? { ...formData, id: editingPortfolio.id }
        : formData;

      const res = await fetch("/api/portfolio", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        toast.success(editingPortfolio ? "作品已更新" : "作品已新增");
        setIsDialogOpen(false);
        resetForm();
        fetchPortfolios();
      } else {
        throw new Error("儲存失敗");
      }
    } catch {
      toast.error("儲存作品失敗");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("確定要刪除這個作品嗎？")) return;

    try {
      const res = await fetch(`/api/portfolio?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("作品已刪除");
        fetchPortfolios();
      } else {
        throw new Error("刪除失敗");
      }
    } catch {
      toast.error("刪除作品失敗");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "DEVELOPMENT",
      externalUrl: "",
      projectRole: "",
      technologies: [],
      projectDate: "",
      isPublic: true,
    });
    setEditingPortfolio(null);
  };

  const openEditDialog = (portfolio: Portfolio) => {
    setEditingPortfolio(portfolio);
    setFormData({
      title: portfolio.title,
      description: portfolio.description || "",
      category: portfolio.category,
      externalUrl: portfolio.externalUrl || "",
      projectRole: portfolio.projectRole || "",
      technologies: portfolio.technologies || [],
      projectDate: portfolio.projectDate?.split("T")[0] || "",
      isPublic: portfolio.isPublic,
    });
    setIsDialogOpen(true);
  };

  const addTech = () => {
    if (newTech.trim() && !formData.technologies.includes(newTech.trim())) {
      setFormData({ ...formData, technologies: [...formData.technologies, newTech.trim()] });
      setNewTech("");
    }
  };

  const removeTech = (tech: string) => {
    setFormData({ ...formData, technologies: formData.technologies.filter((t) => t !== tech) });
  };

  const filteredPortfolios = selectedCategory === "all"
    ? portfolios
    : portfolios.filter((p) => p.category === selectedCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-64 rounded-lg" />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h1 className="text-2xl font-bold mb-2">請先登入</h1>
            <p className="text-muted-foreground mb-6">
              登入後即可建立和管理你的作品集
            </p>
            <Button onClick={() => router.push("/")}>返回首頁登入</Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-muted/50 py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2">我的作品集</h1>
                <p className="text-muted-foreground">
                  展示你的專案和作品，讓更多人看見你的才華
                </p>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={(open) => {
                setIsDialogOpen(open);
                if (!open) resetForm();
              }}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    新增作品
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingPortfolio ? "編輯作品" : "新增作品"}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">作品標題 *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="專案名稱"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="category">類別</Label>
                        <Select
                          value={formData.category}
                          onValueChange={(v) => setFormData({ ...formData, category: v })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(categoryLabels).map(([key, label]) => (
                              <SelectItem key={key} value={key}>
                                <span className="flex items-center gap-2">
                                  {categoryIcons[key]}
                                  {label}
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="projectDate">專案日期</Label>
                        <Input
                          id="projectDate"
                          type="date"
                          value={formData.projectDate}
                          onChange={(e) => setFormData({ ...formData, projectDate: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">描述</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="描述這個專案的內容和成果..."
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="projectRole">你的角色</Label>
                      <Input
                        id="projectRole"
                        value={formData.projectRole}
                        onChange={(e) => setFormData({ ...formData, projectRole: e.target.value })}
                        placeholder="例如：前端開發、專案經理"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="externalUrl">外部連結</Label>
                      <Input
                        id="externalUrl"
                        value={formData.externalUrl}
                        onChange={(e) => setFormData({ ...formData, externalUrl: e.target.value })}
                        placeholder="https://..."
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>使用技術</Label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {formData.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="cursor-pointer"
                            onClick={() => removeTech(tech)}
                          >
                            {tech}
                            <span className="ml-1 text-muted-foreground">×</span>
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input
                          value={newTech}
                          onChange={(e) => setNewTech(e.target.value)}
                          placeholder="新增技術"
                          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech())}
                        />
                        <Button type="button" size="sm" onClick={addTech}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="isPublic"
                        checked={formData.isPublic}
                        onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                        className="rounded"
                      />
                      <Label htmlFor="isPublic" className="cursor-pointer">
                        公開此作品
                      </Label>
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                      <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                        取消
                      </Button>
                      <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                        {editingPortfolio ? "更新" : "新增"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-4 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
              >
                全部
              </Button>
              {Object.entries(categoryLabels).map(([key, label]) => (
                <Button
                  key={key}
                  variant={selectedCategory === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(key)}
                  className="flex items-center gap-1"
                >
                  {categoryIcons[key]}
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            {filteredPortfolios.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPortfolios.map((portfolio) => (
                  <Card key={portfolio.id} className="overflow-hidden group">
                    {/* Thumbnail */}
                    <div className="aspect-video bg-muted relative">
                      {portfolio.thumbnailUrl ? (
                        <img
                          src={portfolio.thumbnailUrl}
                          alt={portfolio.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          {categoryIcons[portfolio.category]}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button size="sm" variant="secondary" onClick={() => openEditDialog(portfolio)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          className="text-destructive"
                          onClick={() => handleDelete(portfolio.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        {portfolio.externalUrl && (
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => window.open(portfolio.externalUrl!, "_blank")}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>

                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold truncate">{portfolio.title}</h3>
                        <Badge variant="secondary" className="ml-2 shrink-0">
                          {categoryLabels[portfolio.category]}
                        </Badge>
                      </div>

                      {portfolio.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {portfolio.description}
                        </p>
                      )}

                      {portfolio.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-3">
                          {portfolio.technologies.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                          {portfolio.technologies.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{portfolio.technologies.length - 3}
                            </Badge>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-3">
                          {portfolio.projectDate && (
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(portfolio.projectDate)}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {portfolio.viewCount}
                          </span>
                        </div>
                        {!portfolio.isPublic && (
                          <Badge variant="outline" className="text-xs">
                            私人
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Briefcase className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">尚無作品</h3>
                <p className="text-muted-foreground mb-6">
                  開始新增你的作品，展示你的專業能力
                </p>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  新增第一個作品
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
