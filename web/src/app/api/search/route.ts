import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// 全站搜尋
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "";
    const type = searchParams.get("type") || "all"; // all, companies, reviews
    const limit = parseInt(searchParams.get("limit") || "10");

    if (!q || q.length < 2) {
      return NextResponse.json({
        success: true,
        data: {
          companies: [],
          reviews: [],
        },
      });
    }

    const results: {
      companies?: unknown[];
      reviews?: unknown[];
    } = {};

    // 搜尋公司
    if (type === "all" || type === "companies") {
      results.companies = await prisma.company.findMany({
        where: {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { description: { contains: q, mode: "insensitive" } },
            { city: { contains: q, mode: "insensitive" } },
          ],
        },
        take: limit,
        orderBy: { dangerScore: "desc" },
        select: {
          id: true,
          name: true,
          city: true,
          dangerScore: true,
          _count: {
            select: {
              reviews: true,
              blacklists: true,
            },
          },
        },
      });
    }

    // 搜尋評論
    if (type === "all" || type === "reviews") {
      results.reviews = await prisma.review.findMany({
        where: {
          status: "APPROVED",
          OR: [
            { pros: { contains: q, mode: "insensitive" } },
            { cons: { contains: q, mode: "insensitive" } },
            { jobTitle: { contains: q, mode: "insensitive" } },
          ],
        },
        take: limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          overallRating: true,
          jobTitle: true,
          createdAt: true,
          company: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: results,
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
