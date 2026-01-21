// ===== User Types =====

export interface User {
  id: string;
  email: string;
  displayName?: string;
  avatarUrl?: string;
  isVerified: boolean;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = "USER" | "MODERATOR" | "ADMIN";

// ===== Company Types =====

export interface Company {
  id: string;
  name: string;
  taxId?: string;
  industryId?: string;
  industry?: Industry;
  size?: CompanySize;
  address?: string;
  city?: string;
  website?: string;
  foundedYear?: number;
  description?: string;
  dangerScore: number;
  blockCount: number;
  reviewCount: number;
  avgRating?: number;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type CompanySize = "TINY" | "SMALL" | "MEDIUM" | "LARGE" | "ENTERPRISE";

export const companySizeLabels: Record<CompanySize, string> = {
  TINY: "1-10 人",
  SMALL: "11-50 人",
  MEDIUM: "51-200 人",
  LARGE: "201-1000 人",
  ENTERPRISE: "1000+ 人",
};

export interface Industry {
  id: string;
  name: string;
  slug: string;
}

// ===== Blacklist Types =====

export interface Blacklist {
  id: string;
  userId: string;
  companyId: string;
  company?: Company;
  reasons: BlockReason[];
  comment?: string;
  createdAt: Date;
}

export type BlockReason =
  | "BULLYING"
  | "OVERTIME"
  | "SALARY_ISSUE"
  | "HARASSMENT"
  | "PUA_MANAGEMENT"
  | "UNFAIR_DISMISSAL"
  | "TOXIC_CULTURE"
  | "DISCRIMINATION"
  | "SAFETY_ISSUE"
  | "OTHER";

export const blockReasonLabels: Record<BlockReason, string> = {
  BULLYING: "職場霸凌",
  OVERTIME: "超時加班",
  SALARY_ISSUE: "薪資問題",
  HARASSMENT: "性騷擾",
  PUA_MANAGEMENT: "PUA 管理",
  UNFAIR_DISMISSAL: "不合理解僱",
  TOXIC_CULTURE: "有毒文化",
  DISCRIMINATION: "歧視",
  SAFETY_ISSUE: "安全問題",
  OTHER: "其他",
};

export const blockReasonIcons: Record<BlockReason, string> = {
  BULLYING: "👊",
  OVERTIME: "⏰",
  SALARY_ISSUE: "💰",
  HARASSMENT: "⚠️",
  PUA_MANAGEMENT: "😰",
  UNFAIR_DISMISSAL: "🚪",
  TOXIC_CULTURE: "☠️",
  DISCRIMINATION: "🚫",
  SAFETY_ISSUE: "🔴",
  OTHER: "❓",
};

// ===== Review Types =====

export interface Review {
  id: string;
  userId: string;
  companyId: string;
  company?: Company;
  overallRating: number;
  workLifeBalance?: number;
  management?: number;
  salary?: number;
  environment?: number;
  growth?: number;
  jobTitle?: string;
  employmentType?: EmploymentType;
  workYearStart?: number;
  workYearEnd?: number;
  pros: string;
  cons: string;
  advice?: string;
  isVerified: boolean;
  status: ReviewStatus;
  helpfulCount: number;
  reportCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";

export const employmentTypeLabels: Record<EmploymentType, string> = {
  FULL_TIME: "全職",
  PART_TIME: "兼職",
  CONTRACT: "約聘",
  INTERN: "實習",
};

export type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED" | "HIDDEN";

// ===== Resume Types =====

export interface Resume {
  id: string;
  userId: string;
  fullName?: string;
  headline?: string;
  summary?: string;
  phone?: string;
  location?: string;
  avatarUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  websiteUrl?: string;
  skills: string[];
  languages?: LanguageSkill[];
  visibility: ResumeVisibility;
  viewCount: number;
  educations: Education[];
  experiences: Experience[];
  certificates: Certificate[];
  createdAt: Date;
  updatedAt: Date;
}

export type ResumeVisibility = "PUBLIC" | "EMPLOYERS_ONLY" | "PRIVATE";

export const resumeVisibilityLabels: Record<ResumeVisibility, string> = {
  PUBLIC: "公開",
  EMPLOYERS_ONLY: "僅企業可見",
  PRIVATE: "隱藏",
};

export interface LanguageSkill {
  language: string;
  level: "BASIC" | "INTERMEDIATE" | "ADVANCED" | "NATIVE";
}

export interface Education {
  id: string;
  resumeId: string;
  school: string;
  degree?: DegreeType;
  field?: string;
  startDate?: Date;
  endDate?: Date;
  description?: string;
}

export type DegreeType = "HIGH_SCHOOL" | "ASSOCIATE" | "BACHELOR" | "MASTER" | "DOCTORATE" | "OTHER";

export const degreeTypeLabels: Record<DegreeType, string> = {
  HIGH_SCHOOL: "高中",
  ASSOCIATE: "專科",
  BACHELOR: "學士",
  MASTER: "碩士",
  DOCTORATE: "博士",
  OTHER: "其他",
};

export interface Experience {
  id: string;
  resumeId: string;
  companyName: string;
  companyId?: string;
  jobTitle: string;
  employmentType?: EmploymentType;
  location?: string;
  startDate: Date;
  endDate?: Date;
  description?: string;
}

export interface Certificate {
  id: string;
  resumeId: string;
  name: string;
  issuer?: string;
  issueDate?: Date;
  expiryDate?: Date;
  credentialUrl?: string;
}

// ===== Portfolio Types =====

export interface Portfolio {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: PortfolioCategory;
  fileUrl?: string;
  fileType?: string;
  externalUrl?: string;
  thumbnailUrl?: string;
  projectRole?: string;
  technologies: string[];
  projectDate?: Date;
  sortOrder: number;
  viewCount: number;
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type PortfolioCategory =
  | "DESIGN"
  | "DEVELOPMENT"
  | "WRITING"
  | "VIDEO"
  | "PHOTOGRAPHY"
  | "MARKETING"
  | "OTHER";

export const portfolioCategoryLabels: Record<PortfolioCategory, string> = {
  DESIGN: "設計作品",
  DEVELOPMENT: "程式開發",
  WRITING: "文案/文章",
  VIDEO: "影音作品",
  PHOTOGRAPHY: "攝影作品",
  MARKETING: "行銷企劃",
  OTHER: "其他",
};

// ===== Danger Score Helper =====

export type DangerLevel = "safe" | "low" | "medium" | "high" | "extreme";

export function getDangerLevel(score: number): DangerLevel {
  if (score <= 20) return "safe";
  if (score <= 40) return "low";
  if (score <= 60) return "medium";
  if (score <= 80) return "high";
  return "extreme";
}

export const dangerLevelLabels: Record<DangerLevel, string> = {
  safe: "安全",
  low: "低風險",
  medium: "中等風險",
  high: "高風險",
  extreme: "極高風險",
};

// ===== API Response Types =====

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}
