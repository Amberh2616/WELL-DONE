import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const experienceSchema = z.object({
  companyName: z.string().min(1, "請輸入公司名稱"),
  companyId: z.string().optional(),
  jobTitle: z.string().min(1, "請輸入職位"),
  employmentType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "INTERN"]).optional(),
  location: z.string().optional(),
  startDate: z.string().transform((s) => new Date(s)),
  endDate: z.string().transform((s) => new Date(s)).optional(),
  description: z.string().optional(),
});

// 新增工作經歷
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "請先登入" } },
        { status: 401 }
      );
    }

    // 確保有履歷
    let resume = await prisma.resume.findUnique({
      where: { userId: user.id },
    });

    if (!resume) {
      resume = await prisma.resume.create({
        data: { userId: user.id },
      });
    }

    const body = await request.json();
    const data = experienceSchema.parse(body);

    const experience = await prisma.experience.create({
      data: {
        ...data,
        resumeId: resume.id,
      },
    });

    return NextResponse.json({
      success: true,
      data: experience,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("Create experience error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
