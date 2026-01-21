# WELL DONE - 開發文檔

> 讓求職者遠離地雷公司的匿名評價平台

---

## 目錄

1. [專案概述](#專案概述)
2. [競品分析](#競品分析)
3. [核心功能](#核心功能)
4. [技術架構](#技術架構)
5. [資料庫設計](#資料庫設計)
6. [API 設計](#api-設計)
7. [頁面規劃](#頁面規劃)
8. [安全與法律考量](#安全與法律考量)
9. [開發階段規劃](#開發階段規劃)
10. [未來擴展](#未來擴展)

---

## 專案概述

### 專案名稱
**WELL DONE**

### 專案目標
建立一個讓員工可以匿名「封鎖」前公司的平台，幫助求職者在投遞履歷前了解公司真實狀況，避開有霸凌、壓榨、不良管理文化的企業。

### 目標用戶
- **主要用戶**：求職者、在職員工
- **次要用戶**：HR、企業管理者（查看自家公司評價）

### 核心價值
1. 透明化職場資訊
2. 保護求職者權益
3. 促進企業改善職場環境

---

## 競品分析

### 各國求職網站優點整理

#### 1. Glassdoor (美國/全球) ⭐ 主要競品

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| 公司評價透明 | 員工匿名評價公司文化、管理風格 | ✅ 已規劃 |
| 薪資資訊公開 | 查看各職位實際薪資範圍 | 🔜 Phase 2 |
| 面試經驗分享 | 前人分享面試題目與流程 | 🔜 未來擴展 |
| 公司評分 | 1-5 星評分快速判斷 | ✅ 已規劃 |
| 內部照片 | 可看到辦公環境實拍 | ❌ 暫不考慮 |
| CEO 評價 | 員工對 CEO 的認可度 | 🔜 可考慮 |

#### 2. LinkedIn (美國/全球)

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| 專業人脈網絡 | 全球 9 億用戶，直接聯繫招聘經理 | ❌ 不同定位 |
| Easy Apply | 一鍵快速投遞履歷 | ❌ 非求職平台 |
| 職涯發展整合 | LinkedIn Learning 技能課程 | 🔜 可考慮 |
| 人脈推薦 | 查看認識的人是否在目標公司 | 🔜 可考慮匿名版 |
| 薪資洞察 | 職位薪資範圍參考 | 🔜 Phase 2 |

#### 3. Indeed (美國/全球)

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| 職缺數量最多 | 全球最大，彙整百萬職缺 | ❌ 不同定位 |
| 搜尋篩選強大 | 依薪資、地點、規模、遠端篩選 | ✅ 已規劃 |
| 申請流程簡單 | 快速投遞多個職缺 | ❌ 非求職平台 |
| 公司評價整合 | 與 Glassdoor 數據互通 | ✅ 已規劃 |
| 薪資估算 | AI 預估職位薪資 | 🔜 可考慮 |

#### 4. 104人力銀行 (台灣) ⭐ 本地競品

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| 本土市場領導者 | 台灣最大求職平台 | 📍 目標市場 |
| 公司評價功能 | 員工匿名評價公司 | ✅ 已規劃（更深入） |
| 薪資公開 | 逐步推動薪資透明 | 🔜 Phase 2 |
| 履歷健診 | 履歷優化建議 | ❌ 不同定位 |
| 外國人友善 | 簽證、語言篩選 | ❌ 暫不考慮 |

#### 5. JobStreet by SEEK (東南亞/亞太)

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| AI 智能配對 | 根據履歷自動推薦職缺 | 🔜 可考慮推薦地雷公司 |
| Top Applicant 徽章 | 顯示優質候選人標記 | 🔜 可考慮「可信評價者」徽章 |
| 自然語言搜尋 | 用一般句子搜尋 | 🔜 Phase 2 |
| 跨國人才庫 | 覆蓋 8 個亞太市場 | 🔜 未來擴展 |
| 薪資探索 | 各職位薪資數據 | 🔜 Phase 2 |

#### 6. Rikunabi / doda (日本)

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| Scout 主動媒合 | 企業主動發送邀請 | ❌ 不同定位 |
| 轉職資源豐富 | 轉職攻略、Q&A | 🔜 可考慮「避雷攻略」 |
| 面試對策 | 面試技巧與企業分析 | 🔜 可整合面試經驗 |
| 新卒專區 | 應屆畢業生專屬 | 🔜 可考慮新鮮人專區 |

#### 7. FlexJobs (美國/全球)

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| 專注遠端工作 | 專門收錄遠端職缺 | 🔜 可加遠端公司評價 |
| 嚴格審核 | 人工審核無詐騙 | ✅ 已規劃評價審核 |
| 品質保證 | 職缺皆合法可靠 | ✅ 已規劃 |

#### 8. ZipRecruiter (美國)

| 優點 | 說明 | WELL DONE 參考 |
|------|------|----------------|
| AI 助手 Phil | 分析技能推薦職缺 | 🔜 可考慮 AI 避雷助手 |
| 個人化推薦 | 根據履歷推送職位 | 🔜 推薦「安全公司」 |
| 雇主主動聯繫 | 雙向媒合 | ❌ 不同定位 |

---

### WELL DONE 獨特優勢 (差異化定位)

| 獨創功能 | 說明 | 競品比較 |
|----------|------|----------|
| 🚫 **公司封鎖系統** | 一鍵封鎖地雷公司，建立個人黑名單 | 無競品有此功能 |
| 📊 **地雷指數** | 0-100 量化評分，快速判斷風險 | Glassdoor 僅 1-5 星 |
| 🏷️ **封鎖原因標籤** | 霸凌、PUA、超時加班等具體分類 | 更細緻的問題分類 |
| 📈 **封鎖統計視覺化** | 原因分布圓餅圖、趨勢圖 | 競品無此呈現 |
| 🏆 **地雷排行榜** | 各產業地雷公司排名 | 競品不敢做 |
| ⚠️ **即時警示** | 追蹤公司有新負評時通知 | 更主動的保護 |
| 🤖 **AI 履歷助理** | 內建 AI 改寫履歷、生成自介、模擬面試 | 104/Glassdoor 無此功能 |
| 📝 **履歷+作品集** | 一站式管理履歷與作品，可匯出 PDF | 結合避雷+求職，獨特定位 |

---

### 功能規劃總覽 (結合競品優點)

#### Phase 1 - MVP 核心 (已規劃)
- ✅ 公司封鎖系統（獨創）
- ✅ 匿名評價系統（參考 Glassdoor）
- ✅ 地雷指數演算法（獨創）
- ✅ 公司搜尋與篩選（參考 Indeed）
- ✅ 封鎖原因標籤（獨創）
- ✅ 履歷系統（參考 104、LinkedIn）
- ✅ 作品集系統（參考 CakeResume、Behance）
- ✅ **AI 履歷助理**（獨創核心特色）

#### Phase 2 - 信任與數據 (規劃中)
- 🔜 薪資透明功能（參考 Glassdoor、104）
- 🔜 任職驗證系統（參考 Glassdoor）
- 🔜 自然語言搜尋（參考 JobStreet）
- 🔜 可信評價者徽章（參考 JobStreet Top Applicant）
- 🔜 AI 模擬面試功能
- 🔜 企業人才搜尋（付費）

#### Phase 3 - 社群互動 (規劃中)
- 🔜 面試經驗分享（參考 Glassdoor）
- 🔜 匿名問答功能（參考 LinkedIn）
- 🔜 避雷攻略專區（參考 Rikunabi 轉職資源）
- 🔜 新鮮人避雷指南（參考日本新卒專區）

#### Phase 4 - AI 增強 (未來)
- 🔜 AI 避雷助手（參考 ZipRecruiter Phil）
- 🔜 智能推薦「安全公司」
- 🔜 評價真實性 AI 檢測
- 🔜 AI 職涯規劃建議

---

## 核心功能

### 1. 公司封鎖系統 (Company Blacklist)

| 功能 | 說明 |
|------|------|
| 封鎖公司 | 用戶可將前公司加入個人黑名單 |
| 封鎖原因標籤 | 預設標籤：霸凌、超時加班、薪資問題、性騷擾、PUA管理、不合理解僱等 |
| 封鎖統計 | 顯示每間公司被封鎖的總次數與原因分布 |
| 地雷指數 | 根據封鎖數量與原因嚴重程度計算 (0-100) |

### 2. 匿名評價系統 (Anonymous Review)

| 功能 | 說明 |
|------|------|
| 撰寫評價 | 匿名分享工作經歷（優點、缺點、建議） |
| 評分項目 | 工作環境、管理風格、薪資福利、工作生活平衡、職涯發展 |
| 任職驗證 | 工作信箱驗證 / 在職證明上傳（模糊處理敏感資訊） |
| 評價審核 | AI + 人工審核，過濾惡意攻擊與不實內容 |

### 3. 公司資料庫 (Company Database)

| 功能 | 說明 |
|------|------|
| 公司基本資料 | 名稱、產業、規模、地址、成立時間 |
| 自動爬取 | 從公開資料（經濟部商工登記）同步公司資訊 |
| 公司頁面 | 整合封鎖統計、評價、地雷指數 |

### 4. 搜尋與探索 (Search & Discovery)

| 功能 | 說明 |
|------|------|
| 關鍵字搜尋 | 公司名稱、統一編號 |
| 篩選條件 | 產業、地區、公司規模、地雷指數範圍 |
| 排行榜 | 最多封鎖、最近被舉報、各產業地雷排行 |

### 5. 用戶系統 (User System)

| 功能 | 說明 |
|------|------|
| 註冊登入 | Email / Google / Facebook OAuth |
| 個人檔案 | 匿名顯示，可設定產業背景 |
| 我的封鎖清單 | 管理已封鎖的公司 |
| 通知系統 | 追蹤的公司有新評價時通知 |

### 6. 社群功能 (Community)

| 功能 | 說明 |
|------|------|
| 討論區 | 依產業/話題分類的匿名討論 |
| 問答功能 | 向曾任職者匿名提問 |
| 按讚/認同 | 對評價表示認同 |

### 7. 履歷系統 (Resume System)

| 功能 | 說明 |
|------|------|
| 基本資料 | 姓名、聯絡方式、自我介紹、頭像 |
| 學歷紀錄 | 學校、科系、學位、就讀期間 |
| 工作經歷 | 公司、職稱、工作內容、任職期間 |
| 技能標籤 | 專業技能、語言能力、證照 |
| 履歷隱私 | 可設定公開/僅企業可見/完全隱藏 |
| 履歷下載 | 匯出 PDF 格式履歷 |

### 8. 作品集系統 (Portfolio System)

| 功能 | 說明 |
|------|------|
| 作品上傳 | 支援圖片、PDF、影片連結、網站連結 |
| 作品分類 | 依類型分類（設計、程式、文案、影音等） |
| 作品描述 | 標題、說明、使用技術、專案角色 |
| 外部連結 | GitHub、Behance、Dribbble 等外部作品連結 |
| 作品排序 | 自訂作品展示順序 |
| 瀏覽統計 | 查看作品被瀏覽次數 |

### 9. AI 履歷助理 (AI Resume Assistant) ⭐ 核心特色

| 功能 | 說明 |
|------|------|
| 履歷健檢 | AI 分析履歷完整度、關鍵字密度、給予改善建議 |
| 段落改寫 | AI 優化履歷文字，讓描述更專業有力 |
| 自我介紹產生器 | 輸入關鍵字，AI 自動生成吸睛的自我介紹 |
| 技能推薦 | 根據職位/產業，AI 推薦應具備的技能標籤 |
| 工作經歷優化 | AI 將工作內容改寫成 STAR 法則格式 |
| 求職信生成 | 根據履歷+目標職位，AI 客製化求職信 |
| 模擬面試 | AI 根據履歷產生面試問題，並評分回答 |
| 職缺配對建議 | AI 分析履歷，推薦適合的產業/職位方向 |

#### AI 技術選型

| 項目 | 技術選項 | 說明 |
|------|----------|------|
| LLM 模型 | OpenAI GPT-4 / Claude | 文字生成、履歷分析 |
| 替代方案 | Gemini / 本地部署 LLaMA | 成本考量可切換 |
| Prompt 管理 | LangChain / 自建 | 管理各種 AI 提示詞 |
| 快取機制 | Redis | 快取常見建議，降低 API 成本 |
| 用量限制 | 每日免費額度 + 付費訂閱 | 控制成本 |

### 10. 企業端功能 (For Business) - Phase 2

| 功能 | 說明 |
|------|------|
| 企業認領 | 公司 HR 認領公司頁面 |
| 官方回應 | 對評價進行官方回覆 |
| 數據報告 | 查看評價趨勢分析 |
| 人才搜尋 | 搜尋公開履歷的求職者（付費功能） |
| 主動邀請 | 向求職者發送面試邀請 |

---

## 技術架構

### 整體架構圖

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                              │
│                   Next.js + TypeScript                       │
│                    (Vercel 部署)                             │
└─────────────────────┬───────────────────────────────────────┘
                      │ HTTPS
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway                             │
│                   (Rate Limiting, Auth)                      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                    Backend API                               │
│               Node.js + Express/Fastify                      │
│                  + TypeScript                                │
└───────┬─────────────────┬─────────────────┬─────────────────┘
        │                 │                 │
        ▼                 ▼                 ▼
┌───────────────┐ ┌───────────────┐ ┌───────────────┐
│  PostgreSQL   │ │     Redis     │ │ Elasticsearch │
│   (主資料庫)   │ │  (快取/Session)│ │   (全文搜尋)   │
└───────────────┘ └───────────────┘ └───────────────┘
```

### 技術選型

| 層級 | 技術 | 原因 |
|------|------|------|
| 前端框架 | Next.js 14+ (App Router) | SSR/SEO 友好、React 生態系 |
| 前端語言 | TypeScript | 型別安全、減少 bug |
| UI 框架 | Tailwind CSS + shadcn/ui | 快速開發、美觀 |
| 後端框架 | Node.js + Fastify | 高效能、TypeScript 支援佳 |
| ORM | Prisma | 型別安全、遷移方便 |
| 主資料庫 | PostgreSQL | 可靠、功能完整 |
| 快取 | Redis | Session、熱門資料快取 |
| 搜尋引擎 | Elasticsearch (或 Meilisearch) | 全文搜尋、模糊匹配 |
| 檔案儲存 | AWS S3 / Cloudflare R2 | 儲存上傳的驗證文件 |
| 部署 | Vercel (前端) + Railway/Render (後端) | 簡單、自動化 |
| CI/CD | GitHub Actions | 自動測試與部署 |

### 目錄結構

```
well-done/
├── apps/
│   ├── web/                    # Next.js 前端
│   │   ├── app/                # App Router 頁面
│   │   ├── components/         # React 元件
│   │   ├── lib/                # 工具函數
│   │   ├── hooks/              # 自定義 Hooks
│   │   └── styles/             # 樣式檔案
│   │
│   └── api/                    # Fastify 後端
│       ├── src/
│       │   ├── routes/         # API 路由
│       │   ├── services/       # 業務邏輯
│       │   ├── models/         # 資料模型
│       │   ├── middlewares/    # 中間件
│       │   └── utils/          # 工具函數
│       └── prisma/             # Prisma Schema
│
├── packages/
│   ├── shared/                 # 共用型別與工具
│   └── ui/                     # 共用 UI 元件
│
├── docker-compose.yml
├── package.json
└── README.md
```

---

## 資料庫設計

### ER Diagram 概念

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│    User      │       │   Company    │       │   Industry   │
├──────────────┤       ├──────────────┤       ├──────────────┤
│ id           │       │ id           │       │ id           │
│ email        │       │ name         │──────▶│ name         │
│ password     │       │ tax_id       │       │ slug         │
│ display_name │       │ industry_id  │       └──────────────┘
│ is_verified  │       │ size         │
│ created_at   │       │ address      │
└──────┬───────┘       │ danger_score │
       │               │ block_count  │
       │               └──────┬───────┘
       │                      │
       ▼                      ▼
┌──────────────┐       ┌──────────────┐
│  Blacklist   │       │    Review    │
├──────────────┤       ├──────────────┤
│ id           │       │ id           │
│ user_id      │──────▶│ user_id      │
│ company_id   │◀──────│ company_id   │
│ reasons[]    │       │ rating       │
│ created_at   │       │ pros         │
└──────────────┘       │ cons         │
                       │ is_verified  │
                       │ status       │
                       └──────────────┘

       │
       ▼
┌──────────────┐       ┌──────────────┐
│    Resume    │       │  Portfolio   │
├──────────────┤       ├──────────────┤
│ id           │       │ id           │
│ user_id      │       │ user_id      │
│ headline     │       │ title        │
│ summary      │       │ description  │
│ visibility   │       │ file_url     │
│ skills[]     │       │ category     │
└──────────────┘       │ view_count   │
       │               └──────────────┘
       ▼
┌──────────────┐       ┌──────────────┐
│  Education   │       │  Experience  │
├──────────────┤       ├──────────────┤
│ id           │       │ id           │
│ resume_id    │       │ resume_id    │
│ school       │       │ company      │
│ degree       │       │ job_title    │
│ field        │       │ description  │
│ start_date   │       │ start_date   │
│ end_date     │       │ end_date     │
└──────────────┘       └──────────────┘
```

### Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ===== 用戶相關 =====

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String?
  displayName   String?
  avatarUrl     String?
  isVerified    Boolean   @default(false)
  role          UserRole  @default(USER)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  blacklists    Blacklist[]
  reviews       Review[]
  reviewVotes   ReviewVote[]
  workHistories WorkHistory[]
  resume        Resume?
  portfolios    Portfolio[]

  @@map("users")
}

enum UserRole {
  USER
  MODERATOR
  ADMIN
}

// ===== 公司相關 =====

model Company {
  id            String    @id @default(cuid())
  name          String
  taxId         String?   @unique  // 統一編號
  industryId    String?
  size          CompanySize?
  address       String?
  city          String?
  website       String?
  foundedYear   Int?
  description   String?

  // 統計欄位 (定期更新)
  dangerScore   Float     @default(0)  // 地雷指數 0-100
  blockCount    Int       @default(0)  // 被封鎖次數
  reviewCount   Int       @default(0)  // 評價數量
  avgRating     Float?                 // 平均評分

  isVerified    Boolean   @default(false)  // 是否有企業認領
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  industry      Industry? @relation(fields: [industryId], references: [id])
  blacklists    Blacklist[]
  reviews       Review[]
  workHistories WorkHistory[]

  @@index([name])
  @@index([dangerScore])
  @@map("companies")
}

enum CompanySize {
  TINY        // 1-10
  SMALL       // 11-50
  MEDIUM      // 51-200
  LARGE       // 201-1000
  ENTERPRISE  // 1000+
}

model Industry {
  id        String    @id @default(cuid())
  name      String    @unique
  slug      String    @unique
  companies Company[]

  @@map("industries")
}

// ===== 封鎖系統 =====

model Blacklist {
  id          String    @id @default(cuid())
  userId      String
  companyId   String
  reasons     BlockReason[]
  comment     String?   // 簡短說明
  createdAt   DateTime  @default(now())

  // Relations
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  company     Company   @relation(fields: [companyId], references: [id], onDelete: Cascade)

  @@unique([userId, companyId])  // 每人只能封鎖同一公司一次
  @@index([companyId])
  @@map("blacklists")
}

enum BlockReason {
  BULLYING           // 職場霸凌
  OVERTIME           // 超時加班
  SALARY_ISSUE       // 薪資問題（拖欠、低於承諾）
  HARASSMENT         // 性騷擾
  PUA_MANAGEMENT     // PUA 式管理
  UNFAIR_DISMISSAL   // 不合理解僱
  TOXIC_CULTURE      // 有毒企業文化
  DISCRIMINATION     // 歧視
  SAFETY_ISSUE       // 安全問題
  OTHER              // 其他
}

// ===== 評價系統 =====

model Review {
  id              String    @id @default(cuid())
  userId          String
  companyId       String

  // 評分 (1-5)
  overallRating   Float
  workLifeBalance Float?
  management      Float?
  salary          Float?
  environment     Float?
  growth          Float?

  // 內容
  jobTitle        String?           // 職位（模糊化）
  employmentType  EmploymentType?
  workYearStart   Int?              // 任職起始年
  workYearEnd     Int?              // 任職結束年（空=仍在職）

  pros            String            // 優點
  cons            String            // 缺點
  advice          String?           // 給管理層的建議

  // 驗證與審核
  isVerified      Boolean   @default(false)  // 是否驗證過任職
  status          ReviewStatus @default(PENDING)

  // 統計
  helpfulCount    Int       @default(0)
  reportCount     Int       @default(0)

  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  // Relations
  user            User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  company         Company   @relation(fields: [companyId], references: [id], onDelete: Cascade)
  votes           ReviewVote[]

  @@index([companyId])
  @@index([status])
  @@map("reviews")
}

enum EmploymentType {
  FULL_TIME
  PART_TIME
  CONTRACT
  INTERN
}

enum ReviewStatus {
  PENDING    // 待審核
  APPROVED   // 已通過
  REJECTED   // 已拒絕
  HIDDEN     // 被檢舉隱藏
}

model ReviewVote {
  id        String    @id @default(cuid())
  userId    String
  reviewId  String
  isHelpful Boolean   // true=有幫助, false=檢舉
  createdAt DateTime  @default(now())

  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  review    Review    @relation(fields: [reviewId], references: [id], onDelete: Cascade)

  @@unique([userId, reviewId])
  @@map("review_votes")
}

// ===== 任職紀錄驗證 =====

model WorkHistory {
  id              String    @id @default(cuid())
  userId          String
  companyId       String

  verifyMethod    VerifyMethod
  verifyData      String?   // 加密儲存的驗證資料
  verifyStatus    VerifyStatus @default(PENDING)
  verifiedAt      DateTime?

  createdAt       DateTime  @default(now())

  user            User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  company         Company   @relation(fields: [companyId], references: [id], onDelete: Cascade)

  @@unique([userId, companyId])
  @@map("work_histories")
}

enum VerifyMethod {
  EMAIL           // 公司信箱驗證
  DOCUMENT        // 文件上傳
  LINKEDIN        // LinkedIn 連結
}

enum VerifyStatus {
  PENDING
  VERIFIED
  REJECTED
}

// ===== 履歷系統 =====

model Resume {
  id            String    @id @default(cuid())
  userId        String    @unique

  // 基本資料
  fullName      String?
  headline      String?             // 職稱/標題
  summary       String?             // 自我介紹
  phone         String?
  location      String?             // 所在地區
  avatarUrl     String?

  // 社群連結
  linkedinUrl   String?
  githubUrl     String?
  websiteUrl    String?

  // 技能
  skills        String[]            // 技能標籤陣列
  languages     Json?               // 語言能力 [{language: "英文", level: "精通"}]

  // 隱私設定
  visibility    ResumeVisibility @default(PRIVATE)

  // 統計
  viewCount     Int       @default(0)

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  educations    Education[]
  experiences   Experience[]
  certificates  Certificate[]

  @@map("resumes")
}

enum ResumeVisibility {
  PUBLIC          // 完全公開
  EMPLOYERS_ONLY  // 僅認證企業可見
  PRIVATE         // 完全隱藏
}

model Education {
  id            String    @id @default(cuid())
  resumeId      String

  school        String              // 學校名稱
  degree        DegreeType?         // 學位
  field         String?             // 科系/主修
  startDate     DateTime?
  endDate       DateTime?           // 空=仍在就讀
  description   String?             // 額外說明

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  resume        Resume    @relation(fields: [resumeId], references: [id], onDelete: Cascade)

  @@map("educations")
}

enum DegreeType {
  HIGH_SCHOOL     // 高中
  ASSOCIATE       // 專科
  BACHELOR        // 學士
  MASTER          // 碩士
  DOCTORATE       // 博士
  OTHER           // 其他
}

model Experience {
  id            String    @id @default(cuid())
  resumeId      String

  companyName   String              // 公司名稱
  companyId     String?             // 關聯到 Company（如有）
  jobTitle      String              // 職稱
  employmentType EmploymentType?
  location      String?             // 工作地點
  startDate     DateTime
  endDate       DateTime?           // 空=仍在職
  description   String?             // 工作內容描述

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  resume        Resume    @relation(fields: [resumeId], references: [id], onDelete: Cascade)

  @@map("experiences")
}

model Certificate {
  id            String    @id @default(cuid())
  resumeId      String

  name          String              // 證照名稱
  issuer        String?             // 發照機構
  issueDate     DateTime?           // 取得日期
  expiryDate    DateTime?           // 到期日（空=永久有效）
  credentialUrl String?             // 證照連結

  createdAt     DateTime  @default(now())

  resume        Resume    @relation(fields: [resumeId], references: [id], onDelete: Cascade)

  @@map("certificates")
}

// ===== 作品集系統 =====

model Portfolio {
  id            String    @id @default(cuid())
  userId        String

  title         String              // 作品標題
  description   String?             // 作品說明
  category      PortfolioCategory   // 作品分類

  // 檔案/連結
  fileUrl       String?             // 上傳的檔案 URL
  fileType      String?             // 檔案類型 (image/pdf/video)
  externalUrl   String?             // 外部連結（GitHub、Behance 等）
  thumbnailUrl  String?             // 縮圖

  // 專案資訊
  projectRole   String?             // 擔任角色
  technologies  String[]            // 使用技術
  projectDate   DateTime?           // 專案日期

  // 排序與統計
  sortOrder     Int       @default(0)
  viewCount     Int       @default(0)
  isPublic      Boolean   @default(true)

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@map("portfolios")
}

enum PortfolioCategory {
  DESIGN          // 設計作品
  DEVELOPMENT     // 程式開發
  WRITING         // 文案/文章
  VIDEO           // 影音作品
  PHOTOGRAPHY     // 攝影作品
  MARKETING       // 行銷企劃
  OTHER           // 其他
}
```

---

## API 設計

### RESTful API Endpoints

#### 認證相關
```
POST   /api/auth/register          # 註冊
POST   /api/auth/login             # 登入
POST   /api/auth/logout            # 登出
POST   /api/auth/refresh           # 刷新 Token
POST   /api/auth/forgot-password   # 忘記密碼
POST   /api/auth/reset-password    # 重設密碼
GET    /api/auth/me                # 取得當前用戶資訊
```

#### 公司相關
```
GET    /api/companies              # 公司列表（支援搜尋、篩選、分頁）
GET    /api/companies/:id          # 公司詳情
GET    /api/companies/:id/stats    # 公司統計資料
GET    /api/companies/search       # 搜尋公司
GET    /api/companies/ranking      # 地雷排行榜
POST   /api/companies              # 新增公司（用戶提交）
```

#### 封鎖相關
```
GET    /api/blacklist              # 我的封鎖清單
POST   /api/blacklist              # 封鎖公司
DELETE /api/blacklist/:companyId   # 取消封鎖
GET    /api/companies/:id/blocks   # 該公司的封鎖統計
```

#### 評價相關
```
GET    /api/reviews                # 評價列表（可依公司篩選）
GET    /api/reviews/:id            # 評價詳情
POST   /api/reviews                # 發表評價
PUT    /api/reviews/:id            # 編輯評價
DELETE /api/reviews/:id            # 刪除評價
POST   /api/reviews/:id/vote       # 評價投票（有幫助/檢舉）
```

#### 驗證相關
```
POST   /api/verify/email/send      # 發送公司信箱驗證碼
POST   /api/verify/email/confirm   # 確認驗證碼
POST   /api/verify/document        # 上傳驗證文件
GET    /api/verify/status          # 查詢驗證狀態
```

#### 產業相關
```
GET    /api/industries             # 產業列表
GET    /api/industries/:id/companies  # 該產業的公司
```

#### 履歷相關
```
GET    /api/resume                 # 取得我的履歷
PUT    /api/resume                 # 更新履歷基本資料
GET    /api/resume/:userId         # 查看他人公開履歷

# 學歷
POST   /api/resume/education       # 新增學歷
PUT    /api/resume/education/:id   # 編輯學歷
DELETE /api/resume/education/:id   # 刪除學歷

# 工作經歷
POST   /api/resume/experience      # 新增工作經歷
PUT    /api/resume/experience/:id  # 編輯工作經歷
DELETE /api/resume/experience/:id  # 刪除工作經歷

# 證照
POST   /api/resume/certificate     # 新增證照
PUT    /api/resume/certificate/:id # 編輯證照
DELETE /api/resume/certificate/:id # 刪除證照

# 匯出
GET    /api/resume/export/pdf      # 匯出 PDF 履歷
```

#### 作品集相關
```
GET    /api/portfolio              # 取得我的作品集列表
POST   /api/portfolio              # 新增作品
GET    /api/portfolio/:id          # 作品詳情
PUT    /api/portfolio/:id          # 編輯作品
DELETE /api/portfolio/:id          # 刪除作品
PUT    /api/portfolio/reorder      # 重新排序作品
POST   /api/portfolio/:id/upload   # 上傳作品檔案
GET    /api/portfolio/user/:userId # 查看他人公開作品集
```

#### AI 履歷助理
```
POST   /api/ai/resume/analyze      # AI 分析履歷，給予改善建議
POST   /api/ai/resume/rewrite      # AI 改寫履歷段落
POST   /api/ai/resume/summary      # AI 生成自我介紹
POST   /api/ai/resume/skills       # AI 推薦技能標籤
POST   /api/ai/experience/enhance  # AI 優化工作經歷描述
POST   /api/ai/cover-letter        # AI 生成求職信
POST   /api/ai/interview/prepare   # AI 模擬面試問答
```

### API Response 格式

```typescript
// 成功回應
interface SuccessResponse<T> {
  success: true;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

// 錯誤回應
interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}
```

---

## 頁面規劃

### 頁面結構

```
/                           # 首頁（搜尋框、熱門地雷、最新評價）
├── /search                 # 搜尋結果頁
├── /company
│   └── /[id]               # 公司詳情頁
│       ├── /reviews        # 公司評價列表
│       └── /stats          # 公司統計
├── /ranking                # 排行榜
│   ├── /most-blocked       # 最多封鎖
│   └── /by-industry        # 依產業
├── /review
│   └── /new                # 發表評價
├── /user
│   ├── /profile            # 個人資料
│   ├── /blacklist          # 我的封鎖清單
│   ├── /reviews            # 我的評價
│   └── /settings           # 設定
├── /resume                 # 履歷系統
│   ├── /edit               # 編輯履歷
│   ├── /preview            # 預覽履歷
│   ├── /[userId]           # 查看他人履歷（公開）
│   └── /ai                 # AI 履歷助理
│       ├── /analyze        # AI 履歷健檢
│       ├── /rewrite        # AI 段落改寫
│       ├── /summary        # AI 自介產生器
│       └── /interview      # AI 模擬面試
├── /portfolio              # 作品集系統
│   ├── /manage             # 管理我的作品集
│   ├── /new                # 新增作品
│   ├── /[id]               # 作品詳情
│   └── /user/[userId]      # 查看他人作品集
├── /auth
│   ├── /login              # 登入
│   ├── /register           # 註冊
│   └── /forgot-password    # 忘記密碼
└── /about                  # 關於我們
    ├── /terms              # 服務條款
    └── /privacy            # 隱私政策
```

### 核心頁面 Wireframe

#### 首頁
```
┌────────────────────────────────────────────────────────────┐
│  [Logo] WELL DONE               [搜尋] [登入] [註冊]        │
├────────────────────────────────────────────────────────────┤
│                                                            │
│        ┌─────────────────────────────────────┐             │
│        │  🔍 搜尋公司名稱或統一編號...        │             │
│        └─────────────────────────────────────┘             │
│                                                            │
│  ────────────────────────────────────────────────────────  │
│                                                            │
│  🔥 本週地雷排行                     📝 最新評價           │
│  ┌──────────────────┐              ┌──────────────────┐   │
│  │ 1. OO科技 (87次) │              │ "管理層完全不... │   │
│  │ 2. XX公司 (65次) │              │ ⭐⭐ - 匿名用戶   │   │
│  │ 3. △△企業 (52次) │              └──────────────────┘   │
│  └──────────────────┘                                      │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

#### 公司詳情頁
```
┌────────────────────────────────────────────────────────────┐
│  [返回] 公司詳情                                           │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────┐  OO科技股份有限公司                              │
│  │ Logo │  科技業 | 台北市 | 201-1000人                    │
│  └──────┘                                                  │
│                                                            │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │ 地雷指數    │ │ 被封鎖次數  │ │ 評價數量    │          │
│  │   🔴 78     │ │    87 次    │ │   123 則    │          │
│  └─────────────┘ └─────────────┘ └─────────────┘          │
│                                                            │
│  封鎖原因分布                                              │
│  ████████████░░░░ 職場霸凌 45%                            │
│  ██████████░░░░░░ 超時加班 38%                            │
│  ████░░░░░░░░░░░░ PUA管理  17%                            │
│                                                            │
│  [🚫 封鎖這間公司]  [✏️ 撰寫評價]                          │
│                                                            │
│  ─────────────────────────────────────────────────────    │
│                                                            │
│  評價列表 (123)                        [排序: 最新優先 ▼]  │
│                                                            │
│  ┌────────────────────────────────────────────────────┐   │
│  │ ⭐⭐ | 前端工程師 | 2023-2024 | ✓ 已驗證           │   │
│  │                                                    │   │
│  │ 👍 優點：同事人很好，技術可以學到東西              │   │
│  │ 👎 缺點：主管 PUA、常態加班到 10 點、薪水偏低     │   │
│  │                                                    │   │
│  │ 👍 32 人認為有幫助                                 │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

#### 履歷編輯頁
```
┌────────────────────────────────────────────────────────────┐
│  [Logo] WELL DONE          [履歷] [作品集] [我的帳號]      │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  我的履歷                    [預覽] [匯出 PDF] [🤖 AI 助理] │
│                                                            │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ 📷 上傳頭像                                          │  │
│  │                                                      │  │
│  │ 姓名: [王小明                    ]                   │  │
│  │ 職稱: [前端工程師                ]                   │  │
│  │ 地區: [台北市        ▼]                              │  │
│  │ Email: [example@email.com        ]                   │  │
│  │ 電話: [0912-345-678              ]                   │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  自我介紹                              [🤖 AI 幫我寫]      │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ 擁有 3 年前端開發經驗，專精 React、TypeScript...    │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  ─────────────────────────────────────────────────────    │
│                                                            │
│  💼 工作經歷                                 [+ 新增]      │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ OO科技 | 前端工程師 | 2022/03 - 至今                │  │
│  │ • 負責公司官網與後台系統開發                        │  │
│  │ • 導入 TypeScript，提升程式碼品質         [🤖 優化] │  │
│  │                                        [編輯] [刪除] │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  🎓 學歷                                     [+ 新增]      │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ 國立台灣大學 | 資訊工程學系 | 學士 | 2018-2022      │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  🏆 技能                                                   │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ [React] [TypeScript] [Next.js] [Tailwind] [+ 新增]  │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  📜 證照                                     [+ 新增]      │
│  🔗 社群連結 (LinkedIn, GitHub)              [+ 新增]      │
│                                                            │
│  隱私設定: ○ 公開  ○ 僅企業可見  ● 隱藏                   │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

#### AI 履歷助理頁
```
┌────────────────────────────────────────────────────────────┐
│  [返回履歷] AI 履歷助理                                    │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  🤖 選擇 AI 功能                                           │
│                                                            │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │  📊 履歷健檢 │ │  ✏️ 段落改寫 │ │  💡 自介產生 │       │
│  │   分析履歷   │ │  優化文字    │ │  生成自介    │       │
│  └──────────────┘ └──────────────┘ └──────────────┘       │
│                                                            │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │  🎯 技能推薦 │ │  📝 求職信   │ │  🎤 模擬面試 │       │
│  │  推薦技能    │ │  生成求職信  │ │  AI 面試官   │       │
│  └──────────────┘ └──────────────┘ └──────────────┘       │
│                                                            │
│  ─────────────────────────────────────────────────────    │
│                                                            │
│  📊 履歷健檢報告                                           │
│                                                            │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  整體評分: ⭐⭐⭐⭐ 82/100                           │  │
│  │                                                      │  │
│  │  ✅ 優點:                                            │  │
│  │  • 工作經歷描述具體，有量化成果                      │  │
│  │  • 技能標籤與職位相關性高                            │  │
│  │                                                      │  │
│  │  ⚠️ 建議改善:                                        │  │
│  │  • 自我介紹可更精簡，突出核心價值                    │  │
│  │  • 建議補充專案成果數據（如：提升效能 30%）          │  │
│  │  • 缺少證照資訊，建議補充                            │  │
│  │                                                      │  │
│  │  [套用建議到履歷]                                    │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  ─────────────────────────────────────────────────────    │
│                                                            │
│  ✏️ AI 段落改寫                                            │
│                                                            │
│  原文:                                                     │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ 負責前端開發，做了很多功能                           │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
│  [🤖 AI 優化]                                              │
│                                                            │
│  AI 建議:                                                  │
│  ┌─────────────────────────────────────────────────────┐  │
│  │ 主導前端架構設計與開發，運用 React + TypeScript      │  │
│  │ 實作 20+ 功能模組，提升使用者體驗並降低載入時間 40% │  │
│  │                                    [採用此版本]      │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

#### 作品集頁面
```
┌────────────────────────────────────────────────────────────┐
│  [Logo] WELL DONE          [履歷] [作品集] [我的帳號]      │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  我的作品集                              [+ 新增作品]      │
│                                                            │
│  篩選: [全部 ▼]  排序: [自訂順序 ▼]                       │
│                                                            │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐          │
│  │  📷         │ │  📷         │ │  📷         │          │
│  │  [作品縮圖] │ │  [作品縮圖] │ │  [作品縮圖] │          │
│  │             │ │             │ │             │          │
│  │ 電商網站    │ │ App UI設計  │ │ 後台系統    │          │
│  │ 程式開發    │ │ 設計作品    │ │ 程式開發    │          │
│  │ 👁 234 views│ │ 👁 189 views│ │ 👁 156 views│          │
│  │ [編輯][刪除]│ │ [編輯][刪除]│ │ [編輯][刪除]│          │
│  └─────────────┘ └─────────────┘ └─────────────┘          │
│                                                            │
│  [拖曳調整順序]                                            │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## 安全與法律考量

### 安全措施

| 項目 | 措施 |
|------|------|
| 密碼儲存 | bcrypt 加密，成本因子 12+ |
| API 認證 | JWT + Refresh Token |
| Rate Limiting | 依 IP 與用戶限制請求頻率 |
| XSS 防護 | 內容消毒、CSP Header |
| SQL Injection | 使用 Prisma ORM 參數化查詢 |
| CSRF | SameSite Cookie + CSRF Token |
| 敏感資料 | 驗證文件加密儲存、定期清除 |

### 法律保護

#### 免責聲明（必須）
```
本平台僅提供用戶匿名分享工作經驗之空間，所有評價內容均為用戶個人觀點，
不代表本平台立場。本平台不對評價內容之真實性、準確性負責。
```

#### 使用者規範
1. 評價必須基於個人真實經歷
2. 禁止人身攻擊、誹謗、造謠
3. 禁止洩露商業機密
4. 禁止張貼他人個資

#### 內容審核機制
1. AI 初步過濾敏感詞與攻擊性內容
2. 用戶檢舉機制
3. 人工審核處理爭議內容
4. 公司申訴管道

#### 公司回應權
- 提供公司官方回應功能
- 明確標示「官方回應」
- 不允許公司刪除或修改用戶評價

---

## 開發階段規劃

### Phase 1：MVP 核心功能

**目標**：最小可行產品上線

- [ ] 專案初始化與環境設定
- [ ] 資料庫 Schema 建立
- [ ] 用戶註冊/登入系統
- [ ] 公司資料庫（手動新增）
- [ ] 封鎖公司功能
- [ ] 基本評價功能（無驗證）
- [ ] 公司搜尋
- [ ] 公司詳情頁
- [ ] 基本首頁

### Phase 2：驗證與信任

**目標**：增加評價可信度

- [ ] 工作信箱驗證
- [ ] 文件上傳驗證
- [ ] 評價審核流程
- [ ] 檢舉機制
- [ ] 地雷指數演算法

### Phase 3：社群與互動

**目標**：增加用戶黏著度

- [ ] 討論區
- [ ] 問答功能
- [ ] 通知系統
- [ ] 用戶追蹤公司

### Phase 4：企業端與商業化

**目標**：建立營收模式

- [ ] 企業認領
- [ ] 企業官方回應
- [ ] 數據分析報告
- [ ] 進階功能訂閱

---

## 未來擴展

### 功能擴展
- [ ] 薪資透明化功能（匿名分享薪資）
- [ ] 面試經驗分享
- [ ] 公司比較功能
- [ ] 職缺整合（爬取 104、1111 等）
- [ ] 行動 App（React Native）

### 技術擴展
- [ ] 全文搜尋優化（Elasticsearch）
- [ ] 推薦系統（根據產業推薦相關公司）
- [ ] 資料分析儀表板
- [ ] 多語言支援

### 資料來源整合
- [ ] 經濟部商工登記 API
- [ ] 勞動部裁罰資料
- [ ] 新聞輿情監控

---

## 附錄

### 環境變數範例

```env
# .env.example

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/well_done"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-super-secret-key"
JWT_EXPIRES_IN="15m"
REFRESH_TOKEN_EXPIRES_IN="7d"

# OAuth
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# AWS S3
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
AWS_S3_BUCKET=""
AWS_REGION=""

# Email
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASS=""

# App
NEXT_PUBLIC_API_URL="http://localhost:3001"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 參考資源

- [Next.js 文件](https://nextjs.org/docs)
- [Prisma 文件](https://www.prisma.io/docs)
- [Fastify 文件](https://www.fastify.io/docs/latest/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)

---

*文件版本：1.0*
*最後更新：2026-01-21*
