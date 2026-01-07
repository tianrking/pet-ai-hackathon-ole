import { NextRequest, NextResponse } from "next/server";
import { generateMockEvidenceAnalysis } from "@/lib/mock-data";
import { CaseType } from "@/types";
import { simulateLoading } from "@/lib/utils";

/**
 * POST /api/analyze-evidence
 * Analyzes uploaded evidence photo using GPT-4o Vision
 * Currently returns mock data for UI development
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageUrl, caseType, petInfo } = body as {
      imageUrl: string;
      caseType: CaseType;
      petInfo: {
        name: string;
        species: string;
        age?: number;
        ageUnit?: string;
      };
    };

    // Validate input
    if (!imageUrl) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "MISSING_IMAGE",
            message: "請提供案發現場照片",
          },
        },
        { status: 400 }
      );
    }

    if (!caseType) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "MISSING_CASE_TYPE",
            message: "請選擇案件類型",
          },
        },
        { status: 400 }
      );
    }

    // Simulate AI processing delay
    await simulateLoading(2000);

    // Generate mock analysis
    const analysis = generateMockEvidenceAnalysis(caseType);

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error("Evidence analysis error:", error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "ANALYSIS_FAILED",
          message: "證據分析失敗，請稍後再試",
          details: error instanceof Error ? error.message : String(error),
        },
      },
      { status: 500 }
    );
  }
}
