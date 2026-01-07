// =====================================================
// PET CSI SCANNER - 場景分析 API
// 使用 GPT-4o Vision 分析圖片並識別風險
// =====================================================

import { NextRequest, NextResponse } from 'next/server';
import { generateSceneAnalysisPrompt } from '@/lib/prompts';
import type {
  AnalyzeSceneRequest,
  AnalyzeSceneResponse,
  ApiError,
  SceneAnalysis,
  PetProfile,
  Hazard,
  ScanSummary,
  QuickWin,
  Urgency,
  RiskLevel,
} from '@/types';

/**
 * POST /api/analyze-scene
 *
 * 分析上傳的場景圖片，識別潛在的寵物風險
 *
 * @requestBody
 * - imageUrl: string (Base64 或 URL)
 * - petProfile: PetProfile
 *
 * @response
 * - success: boolean
 * - data: SceneAnalysis
 */
export async function POST(request: NextRequest) {
  try {
    // 解析請求
    const body: AnalyzeSceneRequest = await request.json();
    const { imageUrl, petProfile } = body;

    // 驗證輸入
    if (!imageUrl) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'MISSING_IMAGE',
          message: '請提供圖片 URL 或 Base64 數據',
        },
      } as ApiError, { status: 400 });
    }

    if (!petProfile) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'MISSING_PROFILE',
          message: '請提供寵物檔案',
        },
      } as ApiError, { status: 400 });
    }

    // 檢查環境變量
    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      console.warn('OpenAI API key not found, returning mock data');
      // 在開發環境中返回模擬數據
      if (process.env.NODE_ENV === 'development') {
        const mockAnalysis = generateMockAnalysis(imageUrl, petProfile);
        return NextResponse.json({
          success: true,
          data: mockAnalysis,
        } as AnalyzeSceneResponse);
      }

      return NextResponse.json({
        success: false,
        error: {
          code: 'MISSING_API_KEY',
          message: 'OpenAI API key 未配置',
        },
      } as ApiError, { status: 500 });
    }

    // 生成 Prompt
    const prompt = generateSceneAnalysisPrompt({
      petType: petProfile.type,
      age: petProfile.age,
      criminalHistory: petProfile.criminalHistory,
    });

    // 調用 OpenAI Vision API
    const startTime = Date.now();

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: prompt,
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageUrl,
                },
              },
            ],
          },
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenAI API error:', errorData);

      return NextResponse.json({
        success: false,
        error: {
          code: 'OPENAI_API_ERROR',
          message: 'OpenAI API 調用失敗',
          details: errorData,
        },
      } as ApiError, { status: response.status });
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'NO_RESPONSE',
          message: 'AI 未返回任何內容',
        },
      } as ApiError, { status: 500 });
    }

    // 解析 JSON 響應
    let analysisData: any;
    try {
      // 嘗試直接解析
      analysisData = JSON.parse(content);
    } catch {
      // 如果失敗，嘗試提取 JSON
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysisData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('無法解析 AI 響應');
      }
    }

    // 構建完整的分析結果
    const analysis: SceneAnalysis = {
      id: `analysis-${Date.now()}`,
      timestamp: Date.now(),
      imageUrl,
      petProfile,
      scanSummary: {
        ...analysisData.scan_summary,
        processingTime: Date.now() - startTime,
      },
      hazards: analysisData.hazards.map((h: any, index: number) => ({
        ...h,
        id: `hazard-${Date.now()}-${index}`,
        isResolved: false,
      })),
      quickWins: analysisData.quick_wins || [],
      metadata: {
        modelVersion: 'gpt-4o',
        apiResponseTime: Date.now() - startTime,
      },
    };

    return NextResponse.json({
      success: true,
      data: analysis,
    } as AnalyzeSceneResponse);

  } catch (error) {
    console.error('Analyze scene API error:', error);

    return NextResponse.json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error instanceof Error ? error.message : '未知錯誤',
      },
    } as ApiError, { status: 500 });
  }
}

// -----------------------------------------------------
// 模擬數據生成器（開發用）
// -----------------------------------------------------

function generateMockAnalysis(imageUrl: string, petProfile: PetProfile): SceneAnalysis {
  const isDog = petProfile.type === 'dog';

  const mockHazards: Hazard[] = [
    {
      id: 'hazard-mock-1',
      itemName: isDog ? '充電數據線' : '玻璃水杯',
      dangerLevel: isDog ? 88 : 95,
      coordinates: { x: 30, y: 40 },
      locationDescription: isDog ? '垂掛在桌邊' : '桌邊緣',
      petMotivation: isDog
        ? '對狗狗來說，這條線看起來就像一條美味的意大利麵！必須咬斷來確認是不是真的。'
        : '貓咪認為這個杯子放在邊緣，一定是主人想看我推下去！推下去的聲音 = 好玩的遊戲！',
      destructionPrediction: isDog
        ? '數據線會被咬斷，可能導致觸電風險或充電器損壞'
        : '杯子會被推落地面，摔得粉碎，水灑一地',
      estimatedCost: isDog ? '$60' : '$65',
      fixInstructions: isDog
        ? ['把數據線收納到盒子里', '使用防咬保護套', '移到狗狗接觸不到的地方']
        : ['把水杯移到櫃子裡', '換成不銹鋼杯', '使用防滑杯墊'],
      urgency: 'high' as Urgency,
      isResolved: false,
    },
    {
      id: 'hazard-mock-2',
      itemName: '廚房垃圾桶',
      dangerLevel: 76,
      coordinates: { x: 70, y: 60 },
      locationDescription: '地板上',
      petMotivation: '垃圾桶 = 寶藏盒！裡面可能有雞骨頭、零食包裝、主人「丟棄」的美味！',
      destructionPrediction: '垃圾會被翻得滿地都是，寵物可能吞下有害物質導致消化問題',
      estimatedCost: '$200',
      fixInstructions: ['使用帶蓋垃圾桶', '放在櫃子裡或台下', '使用寵物防護垃圾桶'],
      urgency: 'medium' as Urgency,
      isResolved: false,
    },
    {
      id: 'hazard-mock-3',
      itemName: isDog ? '運動鞋' : '首飾盒',
      dangerLevel: isDog ? 65 : 82,
      coordinates: { x: 50, y: 75 },
      locationDescription: isDog ? '玄關地板上' : '梳妝台上',
      petMotivation: isDog
        ? '這雙鞋有主人的氣味，咬起來口感紮實，是完美的磨牙玩具！'
        : '這些閃亮的小東西看起來太有趣了，把它們推下桌子聽聽聲音！',
      destructionPrediction: isDog
        ? '鞋子會被咬壞，可能誤食碎塊'
        : '首飾會散落一地，可能遺失或損壞',
      estimatedCost: isDog ? '$80' : '$150',
      fixInstructions: isDog
        ? ['把鞋子收進鞋櫃', '使用鞋架並放在高處', '噴灑防咬噴霧']
        : ['將首飾收納在盒子裡', '使用帶蓋的首飾盒', '放在抽屜中'],
      urgency: 'medium' as Urgency,
      isResolved: false,
    },
  ];

  const mockSummary: ScanSummary = {
    totalHazardsFound: mockHazards.length,
    overallRiskLevel: 'HIGH' as RiskLevel,
    estimatedDamageCost: '$325+',
    confidenceScore: 87,
    processingTime: 2500,
  };

  const mockQuickWins: QuickWin[] = [
    {
      id: 'quickwin-1',
      title: '收納所有垂掛的電線',
      description: '將所有電線收納到寵物無法接觸的地方',
      impact: '節省 $60+',
      effort: 'easy',
    },
    {
      id: 'quickwin-2',
      title: '使用帶蓋垃圾桶',
      description: '將開放式垃圾桶更換為帶蓋式或放入櫃子',
      impact: '節省 $200+',
      effort: 'easy',
    },
    {
      id: 'quickwin-3',
      title: '將易碎物品移到高處',
      description: '將所有易碎物品移到高處或收納櫃',
      impact: '節省 $100+',
      effort: 'medium',
    },
  ];

  return {
    id: `analysis-mock-${Date.now()}`,
    timestamp: Date.now(),
    imageUrl,
    petProfile,
    scanSummary: mockSummary,
    hazards: mockHazards,
    quickWins: mockQuickWins,
    metadata: {
      modelVersion: 'mock-data-v1',
      apiResponseTime: 100,
    },
  };
}
