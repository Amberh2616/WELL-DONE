import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// 取得單一公司詳情
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const company = await prisma.company.findUnique({
      where: { id },
      include: {
        industry: true,
        reviews: {
          where: { status: "APPROVED" },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
        blacklists: {
          orderBy: { createdAt: "desc" },
          take: 5,
          select: {
            id: true,
            reasons: true,
            createdAt: true,
          },
        },
        _count: {
          select: {
            reviews: true,
            blacklists: true,
          },
        },
      },
    });

    if (!company) {
      return NextResponse.json(
        { success: false, error: { code: "NOT_FOUND", message: "找不到此公司" } },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: company,
    });
  } catch (error) {
    console.error("Get company error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
