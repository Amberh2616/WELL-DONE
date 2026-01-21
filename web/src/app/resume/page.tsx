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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Github,
  Briefcase,
  GraduationCap,
  Award,
  Plus,
  Pencil,
  Trash2,
  Bot,
  Sparkles,
  Save,
  Eye,
  Loader2,
  FileText,
  Send,
  Copy,
  Check,
} from "lucide-react";

interface Resume {
  id: string;
  fullName: string | null;
  headline: string | null;
  summary: string | null;
  phone: string | null;
  location: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  websiteUrl: string | null;
  skills: string[];
  visibility: string;
  experiences: Experience[];
  educations: Education[];
  certificates: Certificate[];
}

interface Experience {
  id: string;
  companyName: string;
  jobTitle: string;
  employmentType: string | null;
  location: string | null;
  startDate: string;
  endDate: string | null;
  description: string | null;
}

interface Education {
  id: string;
  school: string;
  degree: string | null;
  field: string | null;
  startDate: string | null;
  endDate: string | null;
  description: string | null;
}

interface Certificate {
  id: string;
  name: string;
  issuer: string | null;
  issueDate: string | null;
  credentialUrl: string | null;
}

function formatDate(date: string | null) {
  if (!date) return "至今";
  return new Date(date).toLocaleDateString("zh-TW", { year: "numeric", month: "short" });
}

function getDegreeLabel(degree: string | null) {
  const degreeMap: Record<string, string> = {
    HIGH_SCHOOL: "高中",
    ASSOCIATE: "副學士",
    BACHELOR: "學士",
    MASTER: "碩士",
    DOCTORATE: "博士",
    OTHER: "其他",
  };
  return degree ? degreeMap[degree] || degree : "";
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

export default function ResumePage() {
  const router = useRouter();
  const [resume, setResume] = useState<Resume | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState("edit");

  // Form states
  const [formData, setFormData] = useState({
    fullName: "",
    headline: "",
    summary: "",
    phone: "",
    location: "",
    linkedinUrl: "",
    githubUrl: "",
    websiteUrl: "",
    skills: [] as string[],
    visibility: "PRIVATE",
  });
  const [newSkill, setNewSkill] = useState("");

  // AI Assistant states
  const [aiMode, setAiMode] = useState<"intro" | "rewrite" | "improve" | "review" | null>(null);
  const [aiInput, setAiInput] = useState("");
  const [aiContext, setAiContext] = useState("");
  const [aiResult, setAiResult] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        setIsLoggedIn(true);
        fetchResume();
      } else {
        setIsLoggedIn(false);
        setIsLoading(false);
      }
    } catch {
      setIsLoggedIn(false);
      setIsLoading(false);
    }
  };

  const fetchResume = async () => {
    try {
      const res = await fetch("/api/resume");
      if (res.ok) {
        const data = await res.json();
        if (data.resume) {
          setResume(data.resume);
          setFormData({
            fullName: data.resume.fullName || "",
            headline: data.resume.headline || "",
            summary: data.resume.summary || "",
            phone: data.resume.phone || "",
            location: data.resume.location || "",
            linkedinUrl: data.resume.linkedinUrl || "",
            githubUrl: data.resume.githubUrl || "",
            websiteUrl: data.resume.websiteUrl || "",
            skills: data.resume.skills || [],
            visibility: data.resume.visibility || "PRIVATE",
          });
        }
      }
    } catch {
      toast.error("載入履歷失敗");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/resume", {
        method: resume ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        setResume(data.resume);
        toast.success("履歷已儲存");
      } else {
        throw new Error("儲存失敗");
      }
    } catch {
      toast.error("儲存履歷失敗");
    } finally {
      setIsSaving(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
  };

  // AI Assistant functions
  const openAiDialog = (mode: "intro" | "rewrite" | "improve" | "review") => {
    setAiMode(mode);
    setAiResult("");
    setAiInput("");
    setAiContext("");

    // Pre-fill based on mode
    if (mode === "intro" && formData.summary) {
      setAiInput(formData.summary);
    } else if (mode === "review") {
      // Compile full resume for review
      const resumeText = `
姓名：${formData.fullName || "未填寫"}
職稱：${formData.headline || "未填寫"}
自我介紹：${formData.summary || "未填寫"}
技能：${formData.skills.join(", ") || "未填寫"}
      `.trim();
      setAiInput(resumeText);
    }
  };

  const handleAiSubmit = async () => {
    if (!aiInput.trim()) {
      toast.error("請輸入內容");
      return;
    }

    setIsAiLoading(true);
    setAiResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: aiMode,
          content: aiInput,
          context: aiContext || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || "AI 服務錯誤");
      }

      setAiResult(data.data.result);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "AI 服務暫時無法使用");
    } finally {
      setIsAiLoading(false);
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(aiResult);
    setCopied(true);
    toast.success("已複製到剪貼簿");
    setTimeout(() => setCopied(false), 2000);
  };

  const applyToSummary = () => {
    if (aiMode === "intro" || aiMode === "rewrite") {
      setFormData({ ...formData, summary: aiResult });
      toast.success("已套用到自我介紹");
      setAiMode(null);
    }
  };

  const getAiModeTitle = () => {
    switch (aiMode) {
      case "intro": return "生成自我介紹";
      case "rewrite": return "改寫段落";
      case "improve": return "優化工作描述";
      case "review": return "履歷健檢";
      default: return "AI 助理";
    }
  };

  const getAiModePlaceholder = () => {
    switch (aiMode) {
      case "intro": return "輸入你的背景資訊，例如：5年前端開發經驗，熟悉 React、TypeScript...";
      case "rewrite": return "輸入想要改寫的段落...";
      case "improve": return "輸入你的工作經歷描述...";
      case "review": return "輸入完整履歷內容進行健檢...";
      default: return "";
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

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <User className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h1 className="text-2xl font-bold mb-2">請先登入</h1>
            <p className="text-muted-foreground mb-6">
              登入後即可建立和管理你的履歷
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
                <h1 className="text-2xl md:text-3xl font-bold mb-2">我的履歷</h1>
                <p className="text-muted-foreground">
                  建立專業履歷，讓優質企業找到你
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  預覽
                </Button>
                <Button size="sm" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  儲存
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="edit">編輯履歷</TabsTrigger>
                <TabsTrigger value="ai">AI 助理</TabsTrigger>
              </TabsList>

              <TabsContent value="edit" className="space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Left Column - Basic Info */}
                  <div className="space-y-6">
                    {/* Profile Card */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <User className="h-5 w-5" />
                          基本資料
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-center mb-4">
                          <Avatar className="h-24 w-24">
                            <AvatarImage src="" />
                            <AvatarFallback className="text-2xl">
                              {formData.fullName?.charAt(0) || "?"}
                            </AvatarFallback>
                          </Avatar>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="fullName">姓名</Label>
                          <Input
                            id="fullName"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="你的姓名"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="headline">職稱/標語</Label>
                          <Input
                            id="headline"
                            value={formData.headline}
                            onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                            placeholder="例如：資深前端工程師"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">電話</Label>
                          <Input
                            id="phone"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="0912-345-678"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="location">所在地</Label>
                          <Input
                            id="location"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            placeholder="台北市"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="visibility">履歷可見度</Label>
                          <Select
                            value={formData.visibility}
                            onValueChange={(v) => setFormData({ ...formData, visibility: v })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="PRIVATE">僅自己可見</SelectItem>
                              <SelectItem value="EMPLOYERS_ONLY">企業可見</SelectItem>
                              <SelectItem value="PUBLIC">公開</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Links Card */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Globe className="h-5 w-5" />
                          社群連結
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="linkedin" className="flex items-center gap-2">
                            <Linkedin className="h-4 w-4" />
                            LinkedIn
                          </Label>
                          <Input
                            id="linkedin"
                            value={formData.linkedinUrl}
                            onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                            placeholder="https://linkedin.com/in/..."
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="github" className="flex items-center gap-2">
                            <Github className="h-4 w-4" />
                            GitHub
                          </Label>
                          <Input
                            id="github"
                            value={formData.githubUrl}
                            onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                            placeholder="https://github.com/..."
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="website" className="flex items-center gap-2">
                            <Globe className="h-4 w-4" />
                            個人網站
                          </Label>
                          <Input
                            id="website"
                            value={formData.websiteUrl}
                            onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                            placeholder="https://..."
                          />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Skills Card */}
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Sparkles className="h-5 w-5" />
                          技能
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {formData.skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="cursor-pointer"
                              onClick={() => removeSkill(skill)}
                            >
                              {skill}
                              <span className="ml-1 text-muted-foreground">×</span>
                            </Badge>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <Input
                            value={newSkill}
                            onChange={(e) => setNewSkill(e.target.value)}
                            placeholder="新增技能"
                            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                          />
                          <Button type="button" size="sm" onClick={addSkill}>
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Right Column - Main Content */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Summary */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">自我介紹</CardTitle>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openAiDialog("intro")}
                        >
                          <Bot className="h-4 w-4 mr-1" />
                          AI 生成
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <Textarea
                          value={formData.summary}
                          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                          placeholder="簡短介紹你自己、你的專長和職涯目標..."
                          rows={4}
                        />
                      </CardContent>
                    </Card>

                    {/* Experience */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Briefcase className="h-5 w-5" />
                          工作經歷
                        </CardTitle>
                        <Button size="sm" variant="outline">
                          <Plus className="h-4 w-4 mr-1" />
                          新增
                        </Button>
                      </CardHeader>
                      <CardContent>
                        {resume?.experiences && resume.experiences.length > 0 ? (
                          <div className="space-y-4">
                            {resume.experiences.map((exp) => (
                              <div key={exp.id} className="border-b last:border-0 pb-4 last:pb-0">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h4 className="font-medium">{exp.jobTitle}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      {exp.companyName}
                                      {exp.employmentType && ` · ${getEmploymentTypeLabel(exp.employmentType)}`}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                                      {exp.location && ` · ${exp.location}`}
                                    </p>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button variant="ghost" size="sm">
                                      <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" className="text-destructive">
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                                {exp.description && (
                                  <p className="text-sm mt-2 text-muted-foreground">{exp.description}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-muted-foreground">
                            <Briefcase className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p>尚未新增工作經歷</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Education */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <GraduationCap className="h-5 w-5" />
                          學歷
                        </CardTitle>
                        <Button size="sm" variant="outline">
                          <Plus className="h-4 w-4 mr-1" />
                          新增
                        </Button>
                      </CardHeader>
                      <CardContent>
                        {resume?.educations && resume.educations.length > 0 ? (
                          <div className="space-y-4">
                            {resume.educations.map((edu) => (
                              <div key={edu.id} className="border-b last:border-0 pb-4 last:pb-0">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h4 className="font-medium">{edu.school}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      {getDegreeLabel(edu.degree)}
                                      {edu.field && ` · ${edu.field}`}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                                    </p>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button variant="ghost" size="sm">
                                      <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" className="text-destructive">
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-muted-foreground">
                            <GraduationCap className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p>尚未新增學歷</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    {/* Certificates */}
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Award className="h-5 w-5" />
                          證照
                        </CardTitle>
                        <Button size="sm" variant="outline">
                          <Plus className="h-4 w-4 mr-1" />
                          新增
                        </Button>
                      </CardHeader>
                      <CardContent>
                        {resume?.certificates && resume.certificates.length > 0 ? (
                          <div className="space-y-4">
                            {resume.certificates.map((cert) => (
                              <div key={cert.id} className="border-b last:border-0 pb-4 last:pb-0">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <h4 className="font-medium">{cert.name}</h4>
                                    <p className="text-sm text-muted-foreground">
                                      {cert.issuer}
                                      {cert.issueDate && ` · ${formatDate(cert.issueDate)}`}
                                    </p>
                                  </div>
                                  <div className="flex gap-1">
                                    <Button variant="ghost" size="sm">
                                      <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="sm" className="text-destructive">
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-muted-foreground">
                            <Award className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p>尚未新增證照</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="ai">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="h-6 w-6 text-primary" />
                      AI 履歷助理
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground">
                      使用 AI 幫助你改善履歷內容，讓你的履歷更專業、更吸引人。
                    </p>

                    <div className="grid md:grid-cols-2 gap-4">
                      <Card
                        className="border-2 hover:border-primary transition-colors cursor-pointer"
                        onClick={() => openAiDialog("intro")}
                      >
                        <CardContent className="p-6 text-center">
                          <Sparkles className="h-8 w-8 mx-auto mb-2 text-primary" />
                          <h3 className="font-medium mb-1">生成自我介紹</h3>
                          <p className="text-sm text-muted-foreground">
                            根據你的背景生成專業自我介紹
                          </p>
                        </CardContent>
                      </Card>

                      <Card
                        className="border-2 hover:border-primary transition-colors cursor-pointer"
                        onClick={() => openAiDialog("rewrite")}
                      >
                        <CardContent className="p-6 text-center">
                          <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
                          <h3 className="font-medium mb-1">改寫段落</h3>
                          <p className="text-sm text-muted-foreground">
                            讓 AI 幫你改寫成更專業的內容
                          </p>
                        </CardContent>
                      </Card>

                      <Card
                        className="border-2 hover:border-primary transition-colors cursor-pointer"
                        onClick={() => openAiDialog("improve")}
                      >
                        <CardContent className="p-6 text-center">
                          <Briefcase className="h-8 w-8 mx-auto mb-2 text-primary" />
                          <h3 className="font-medium mb-1">優化工作描述</h3>
                          <p className="text-sm text-muted-foreground">
                            強化你的工作經歷描述
                          </p>
                        </CardContent>
                      </Card>

                      <Card
                        className="border-2 hover:border-primary transition-colors cursor-pointer"
                        onClick={() => openAiDialog("review")}
                      >
                        <CardContent className="p-6 text-center">
                          <Eye className="h-8 w-8 mx-auto mb-2 text-primary" />
                          <h3 className="font-medium mb-1">履歷健檢</h3>
                          <p className="text-sm text-muted-foreground">
                            全面審閱履歷並提供改善建議
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />

      {/* AI Dialog */}
      <Dialog open={aiMode !== null} onOpenChange={(open) => !open && setAiMode(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              {getAiModeTitle()}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>輸入內容</Label>
              <Textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={getAiModePlaceholder()}
                rows={5}
              />
            </div>

            {(aiMode === "intro" || aiMode === "rewrite") && (
              <div className="space-y-2">
                <Label>目標職位（選填）</Label>
                <Input
                  value={aiContext}
                  onChange={(e) => setAiContext(e.target.value)}
                  placeholder="例如：前端工程師、產品經理"
                />
              </div>
            )}

            <Button
              onClick={handleAiSubmit}
              disabled={isAiLoading || !aiInput.trim()}
              className="w-full"
            >
              {isAiLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  AI 生成中...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  開始生成
                </>
              )}
            </Button>

            {aiResult && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>AI 結果</Label>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={copyResult}>
                      {copied ? (
                        <Check className="h-4 w-4 mr-1" />
                      ) : (
                        <Copy className="h-4 w-4 mr-1" />
                      )}
                      {copied ? "已複製" : "複製"}
                    </Button>
                    {(aiMode === "intro" || aiMode === "rewrite") && (
                      <Button size="sm" onClick={applyToSummary}>
                        套用到自我介紹
                      </Button>
                    )}
                  </div>
                </div>
                <div className="bg-muted rounded-lg p-4 whitespace-pre-wrap text-sm">
                  {aiResult}
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
