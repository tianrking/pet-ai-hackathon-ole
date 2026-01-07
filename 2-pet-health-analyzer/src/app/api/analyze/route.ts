import { NextRequest, NextResponse } from "next/server";
import { getAnalysisPrompt } from "@/lib/prompts";

// OpenAI API 配置
const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageUrl, specimenType } = body;

    if (!imageUrl) {
      return NextResponse.json(
        { error: "缺少圖片 URL" },
        { status: 400 }
      );
    }

    if (!specimenType) {
      return NextResponse.json(
        { error: "缺少標本類型" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "服務器配置錯誤" },
        { status: 500 }
      );
    }

    // 獲取對應的 Prompt
    const prompt = getAnalysisPrompt(specimenType);

    // 調用 OpenAI Vision API
    const response = await fetch(OPENAI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt,
              },
              {
                type: "image_url",
                image_url: {
                  url: imageUrl,
                },
              },
            ],
          },
        ],
        max_tokens: 2000,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("OpenAI API error:", error);
      return NextResponse.json(
        { error: "AI 分析服務暫時不可用" },
        { status: 503 }
      );
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { error: "無法獲取分析結果" },
        { status: 500 }
      );
    }

    // 解析 JSON 回應
    let parsedResult;
    try {
      // 提取 JSON 部分（處理可能的額外文本）
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedResult = JSON.parse(jsonMatch[0]);
      } else {
        parsedResult = JSON.parse(content);
      }
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      return NextResponse.json(
        { error: "分析結果格式錯誤" },
        { status: 500 }
      );
    }

    // 返回結果
    return NextResponse.json({
      success: true,
      data: parsedResult,
    });
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "服務器內部錯誤" },
      { status: 500 }
    );
  }
}
