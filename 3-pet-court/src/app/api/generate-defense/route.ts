import { NextRequest, NextResponse } from "next/server";
import { generateMockDefenseArgument } from "@/lib/mock-data";
import { CaseType } from "@/types";
import { simulateLoading } from "@/lib/utils";

/**
 * POST /api/generate-defense
 * Generates humorous defense argument
 * Currently returns mock data for UI development
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { caseType, evidence, petInfo, preferredStyle } = body as {
      caseType: CaseType;
      evidence: any;
      petInfo: {
        name: string;
        species: string;
        age?: number;
        ageUnit?: string;
      };
      preferredStyle?: string;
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

    // Simulate AI generation delay
    await simulateLoading(1500);

    // Generate mock defense argument
    const defense = generateMockDefenseArgument(caseType, petInfo.name);

    return NextResponse.json({
      success: true,
      data: defense,
    });
  } catch (error) {
    console.error("Defense generation error:", error);

    return NextResponse.json(
      {
        success: false,
        error: {
          code: "DEFENSE_GENERATION_FAILED",
          message: "辯護詞生成失敗，請稍後再試",
          details: error instanceof Error ? error.message : String(error),
        },
      },
      { status: 500 }
    );
  }
}
