import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const createReviewSchema = z.object({
  companyId: z.string().min(1, "請選擇公司"),
  overallRating: z.number().min(1).max(5),
  workLifeBalance: z.number().min(1).max(5).optional(),
  management: z.number().min(1).max(5).optional(),
  salary: z.number().min(1).max(5).optional(),
  environment: z.number().min(1).max(5).optional(),
  growth: z.number().min(1).max(5).optional(),
  jobTitle: z.string().optional(),
  employmentType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERN"]).optional(),
  workYearStart: z.number().optional(),
  workYearEnd: z.number().optional(),
  pros: z.string().min(10, "優點至少需要 10 個字元"),
  cons: z.string().min(10, "缺點至少需要 10 個字元"),
  advice: z.string().optional(),
});

// 取得評論列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const companyId = searchParams.get("companyId");
    const status = searchParams.get("status") || "APPROVED";

    const where: Record<string, unknown> = {
      status,
    };

    if (companyId) {
      where.companyId = companyId;
    }

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          company: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),
      prisma.review.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        reviews,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get reviews error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}

// 新增評論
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
    const data = createReviewSchema.parse(body);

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

    // 建立評論
    const review = await prisma.review.create({
      data: {
        ...data,
        userId: user.id,
        status: "PENDING", // 需要審核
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

    return NextResponse.json({
      success: true,
      data: review,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("Create review error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
