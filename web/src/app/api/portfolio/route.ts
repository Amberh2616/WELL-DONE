import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const createPortfolioSchema = z.object({
  title: z.string().min(1, "請輸入作品名稱"),
  description: z.string().optional(),
  category: z.enum([
    "DESIGN",
    "DEVELOPMENT",
    "WRITING",
    "VIDEO",
    "PHOTOGRAPHY",
    "MARKETING",
    "OTHER",
  ]),
  fileUrl: z.string().url().optional().or(z.literal("")),
  externalUrl: z.string().url().optional().or(z.literal("")),
  thumbnailUrl: z.string().url().optional().or(z.literal("")),
  projectRole: z.string().optional(),
  technologies: z.array(z.string()).optional(),
  projectDate: z.string().transform((s) => new Date(s)).optional(),
  isPublic: z.boolean().default(true),
});

// 取得作品集列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    // 如果有指定 userId，取得該用戶的公開作品
    if (userId) {
      const portfolios = await prisma.portfolio.findMany({
        where: {
          userId,
          isPublic: true,
        },
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      });

      return NextResponse.json({
        success: true,
        data: portfolios,
      });
    }

    // 否則取得當前用戶的所有作品
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "請先登入" } },
        { status: 401 }
      );
    }

    const portfolios = await prisma.portfolio.findMany({
      where: { userId: user.id },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({
      success: true,
      data: portfolios,
    });
  } catch (error) {
    console.error("Get portfolios error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}

// 新增作品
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
    const data = createPortfolioSchema.parse(body);

    const portfolio = await prisma.portfolio.create({
      data: {
        ...data,
        userId: user.id,
        fileUrl: data.fileUrl || null,
        externalUrl: data.externalUrl || null,
        thumbnailUrl: data.thumbnailUrl || null,
      },
    });

    return NextResponse.json({
      success: true,
      data: portfolio,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("Create portfolio error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
