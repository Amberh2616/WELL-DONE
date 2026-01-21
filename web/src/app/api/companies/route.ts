import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const createCompanySchema = z.object({
  name: z.string().min(1, "請輸入公司名稱"),
  taxId: z.string().optional(),
  industryId: z.string().optional(),
  size: z.enum(["TINY", "SMALL", "MEDIUM", "LARGE", "ENTERPRISE"]).optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  website: z.string().url().optional().or(z.literal("")),
  foundedYear: z.number().optional(),
  description: z.string().optional(),
});

// 取得公司列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";
    const city = searchParams.get("city") || "";
    const sortBy = searchParams.get("sortBy") || "dangerScore";
    const order = searchParams.get("order") || "desc";

    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (city) {
      where.city = city;
    }

    const [companies, total] = await Promise.all([
      prisma.company.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: order },
        include: {
          industry: true,
          _count: {
            select: {
              reviews: true,
              blacklists: true,
            },
          },
        },
      }),
      prisma.company.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        companies,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get companies error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}

// 新增公司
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
    const data = createCompanySchema.parse(body);

    // 檢查公司是否已存在
    const existing = await prisma.company.findFirst({
      where: { name: { equals: data.name, mode: "insensitive" } },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: { code: "COMPANY_EXISTS", message: "此公司已存在" } },
        { status: 400 }
      );
    }

    const company = await prisma.company.create({
      data: {
        ...data,
        website: data.website || null,
      },
    });

    return NextResponse.json({
      success: true,
      data: company,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("Create company error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
