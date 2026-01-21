import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const educationSchema = z.object({
  school: z.string().min(1, "請輸入學校名稱"),
  degree: z.enum(["HIGH_SCHOOL", "ASSOCIATE", "BACHELOR", "MASTER", "DOCTORATE", "OTHER"]).optional(),
  field: z.string().optional(),
  startDate: z.string().transform((s) => new Date(s)).optional(),
  endDate: z.string().transform((s) => new Date(s)).optional(),
  description: z.string().optional(),
});

// 新增學歷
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
    const data = educationSchema.parse(body);

    const education = await prisma.education.create({
      data: {
        ...data,
        resumeId: resume.id,
      },
    });

    return NextResponse.json({
      success: true,
      data: education,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("Create education error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
