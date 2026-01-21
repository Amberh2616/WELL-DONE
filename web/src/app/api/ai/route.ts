import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";

const aiRequestSchema = z.object({
  type: z.enum(["review", "rewrite", "intro", "improve"]),
  content: z.string().min(1, "請輸入內容"),
  context: z.string().optional(),
});

// AI 履歷助理 - 使用 Groq + Llama 3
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
    const { type, content, context } = aiRequestSchema.parse(body);

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: { code: "CONFIG_ERROR", message: "AI 服務尚未設定，請在 .env 設定 GROQ_API_KEY" } },
        { status: 500 }
      );
    }

    const prompts: Record<string, string> = {
      review: `你是專業的履歷顧問。請審閱以下履歷內容，並提供詳細的改善建議：

履歷內容：
${content}

請提供：
1. 整體評分 (1-10)
2. 優點
3. 需要改善的地方
4. 具體修改建議`,

      rewrite: `你是專業的履歷撰寫專家。請改寫以下段落，使其更專業、更有吸引力：

原文：
${content}

${context ? `背景資訊：${context}` : ""}

請提供改寫後的版本，並說明修改的原因。`,

      intro: `你是專業的履歷撰寫專家。請根據以下資訊，撰寫一段專業的自我介紹：

資訊：
${content}

${context ? `目標職位：${context}` : ""}

請撰寫 2-3 段的自我介紹，突出個人優勢和專業能力。`,

      improve: `你是專業的職涯顧問。請根據以下工作經歷，提供改善建議：

經歷：
${content}

請提供：
1. 如何量化成就
2. 使用更有力的動詞
3. 突出關鍵技能的建議`,
    };

    // 使用 Groq API (相容 OpenAI 格式)
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: "你是 WELL DONE 平台的 AI 履歷助理，專門幫助求職者優化履歷。回答請使用繁體中文。",
          },
          {
            role: "user",
            content: prompts[type],
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Groq API error:", errorText);
      return NextResponse.json(
        { success: false, error: { code: "AI_ERROR", message: "AI 服務暫時無法使用" } },
        { status: 500 }
      );
    }

    const data = await response.json();
    const result = data.choices[0]?.message?.content || "";

    return NextResponse.json({
      success: true,
      data: {
        result,
        type,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: { code: "VALIDATION_ERROR", message: error.issues[0].message } },
        { status: 400 }
      );
    }
    console.error("AI assistant error:", error);
    return NextResponse.json(
      { success: false, error: { code: "SERVER_ERROR", message: "伺服器錯誤" } },
      { status: 500 }
    );
  }
}
