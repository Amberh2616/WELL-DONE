import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const updateResumeSchema = z.object({
  fullName: z.string().optional(),
  headline: z.string().optional(),
  summary: z.string().optional(),
  phone: z.string().optional(),
  location: z.string().optional(),
  linkedinUrl: z.string().url().optional().or(z.literal("")),
  githubUrl: z.string().url().optional().or(z.literal("")),
  websiteUrl: z.string().url().optional().or(z.literal("")),
  skills: z.array(z.string()).optional(),
  languages: z.any().optional(),
  visibility: z.enum(["PUBLIC", "EMPLOYERS_ONLY", "PRIVATE"]).optional(),
});

// 取得當前用戶履歷
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "請先登入" } },
        { status: 401 }
      );
    }

    let resume = await prisma.resume.findUnique({
      where: { userId: user.id },
      include: {
        educations: {
          orderBy: { startDate: "desc" },
        },
        experiences: {
          orderBy: { startDate: "desc" },
        },
        certificates: {
          orderBy: { issueDate: "desc" },
        },
      },
    });

    // 如果沒有履歷，自動建立
    if (!resume) {
      resume = await prisma.resume.create({
        data: {
          userId: user.id,
        },
        include: {
          educations: true,
          experiences: true,
          certificates: true,
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: resume,
    });
  } catch (error) {
    console.error("Get resume error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}

// 更新履歷
export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: { code: "UNAUTHORIZED", message: "請先登入" } },
        { status: 401 }
      );
    }

    const body = await request.json();
    const data = updateResumeSchema.parse(body);

    // 處理空字串 URL
    const cleanData = {
      ...data,
      linkedinUrl: data.linkedinUrl || null,
      githubUrl: data.githubUrl || null,
      websiteUrl: data.websiteUrl || null,
    };

    const resume = await prisma.resume.upsert({
      where: { userId: user.id },
      update: cleanData,
      create: {
        userId: user.id,
        ...cleanData,
      },
      include: {
        educations: true,
        experiences: true,
        certificates: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: resume,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("Update resume error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
