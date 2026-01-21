import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const createBlacklistSchema = z.object({
  companyId: z.string().min(1, "請選擇公司"),
  reasons: z.array(z.enum([
    "BULLYING",
    "OVERTIME",
    "SALARY_ISSUE",
    "HARASSMENT",
    "PUA_MANAGEMENT",
    "UNFAIR_DISMISSAL",
    "TOXIC_CULTURE",
    "DISCRIMINATION",
    "SAFETY_ISSUE",
    "OTHER",
  ])).min(1, "請至少選擇一個原因"),
  comment: z.string().min(10, "說明至少需要 10 個字元").optional(),
});

// 取得黑名單列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const companyId = searchParams.get("companyId");

    const where: Record<string, unknown> = {};

    if (companyId) {
      where.companyId = companyId;
    }

    const [blacklists, total] = await Promise.all([
      prisma.blacklist.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          company: {
            select: {
              id: true,
              name: true,
              dangerScore: true,
            },
          },
        },
      }),
      prisma.blacklist.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        blacklists,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get blacklist error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}

// 新增黑名單舉報
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "請先登入" } },
        { status: 401 }
      );
    }

    const body = await request.json();
    const data = createBlacklistSchema.parse(body);

    // 檢查公司是否存在
    const company = await prisma.company.findUnique({
      where: { id: data.companyId },
    });

    if (!company) {
      return NextResponse.json(
        { success: false, error: { code: "NOT_FOUND", message: "找不到此公司" } },
        { status: 404 }
      );
    }

    // 檢查用戶是否已經封鎖過此公司
    const existing = await prisma.blacklist.findUnique({
      where: {
        userId_companyId: {
          userId: user.id,
          companyId: data.companyId,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: { code: "ALREADY_BLOCKED", message: "您已封鎖過此公司" } },
        { status: 400 }
      );
    }

    // 建立封鎖記錄
    const blacklist = await prisma.blacklist.create({
      data: {
        userId: user.id,
        companyId: data.companyId,
        reasons: data.reasons,
        comment: data.comment,
      },
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    // 更新公司封鎖計數和危險指數
    await updateCompanyStats(data.companyId);

    return NextResponse.json({
      success: true,
      data: blacklist,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("Create blacklist error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}

// 更新公司統計和危險指數
async function updateCompanyStats(companyId: string) {
  const blacklists = await prisma.blacklist.findMany({
    where: { companyId },
  });

  const reviews = await prisma.review.findMany({
    where: { companyId, status: "APPROVED" },
  });

  // 計算危險指數
  let score = 0;

  // 封鎖原因權重
  const reasonWeights: Record<string, number> = {
    BULLYING: 15,
    OVERTIME: 12,
    SALARY_ISSUE: 18,
    HARASSMENT: 20,
    PUA_MANAGEMENT: 15,
    UNFAIR_DISMISSAL: 16,
    TOXIC_CULTURE: 14,
    DISCRIMINATION: 18,
    SAFETY_ISSUE: 20,
    OTHER: 8,
  };

  // 計算封鎖分數
  for (const bl of blacklists) {
    for (const reason of bl.reasons) {
      score += reasonWeights[reason] || 8;
    }
  }

  // 評論影響 (低評分會增加危險指數)
  if (reviews.length > 0) {
    const avgRating =
      reviews.reduce((sum: number, r) => sum + r.overallRating, 0) / reviews.length;
    // 評分 1-5，轉換為 0-20 的危險加分
    score += (5 - avgRating) * 4;
  }

  // 限制在 0-100 之間
  const dangerScore = Math.min(Math.max(Math.round(score), 0), 100);

  await prisma.company.update({
    where: { id: companyId },
    data: {
      dangerScore,
      blockCount: blacklists.length,
      reviewCount: reviews.length,
      avgRating: reviews.length > 0
        ? reviews.reduce((sum: number, r) => sum + r.overallRating, 0) / reviews.length
        : null,
    },
  });
}
