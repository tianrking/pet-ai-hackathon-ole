import { NextRequest, NextResponse } from "next/server";
import { generateMockVerdict } from "@/lib/mock-data";
import { CaseType } from "@/types";
import { simulateLoading } from "@/lib/utils";

/**
 * POST /api/issue-verdict
 * Generates verdict with training advice
 * Currently returns mock data for UI development
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { caseType, evidence, petInfo, defenseArgument } = body as {
      caseType: CaseType;
      evidence: any;
      petInfo: {
        name: string;
        species: string;
        age?: number;
        ageUnit?: string;
      };
      defenseArgument?: any;
    };

    // Validate input
    if (!caseType) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "MISSING_CASE_TYPE",
            message: "缺少案件類型",
          },
        },
        { status: 400 }
      );
    }

    if (!petInfo?.name) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "MISSING_PET_INFO",
            message: "缺少寵物信息",
          },
        },
        { status: 400 }
      );
    }

    // Simulate AI verdict generation delay
    await simulateLoading(2500);

    // Generate mock verdict
    const verdict = generateMockVerdict(
      caseType,
      petInfo.name,
      petInfo.age || 12
    );

    return NextResponse.json({
      success: true,
      data: verdict,
    });
  } catch (error) {
    console.error("Verdict generation error:", error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "VERDICT_GENERATION_FAILED",
          message: "判決生成失敗，請稍後再試",
          details: error instanceof Error ? error.message : String(error),
        },
      },
      { status: 500 }
    );
  }
}
