// =====================================================
// PET CSI SCANNER - 犯罪預測圖生成 API
// 使用 AI 生成寵物破壞場景的預測圖片
// =====================================================

import { NextRequest, NextResponse } from 'next/server';
import { generatePredictionImagePrompt } from '@/lib/prompts';
import type {
  GeneratePredictionRequest,
  GeneratePredictionResponse,
  ApiError,
} from '@/types';

/**
 * POST /api/generate-prediction
 *
 * 根據風險物品生成寵物破壞後的預測圖片
 *
 * @requestBody
 * - hazardId: string
 * - sceneAnalysisId: string
 * - petType: 'dog' | 'cat'
 *
 * @response
 * - success: boolean
 * - data: { predictionImageUrl: string, description: string }
 */
export async function POST(request: NextRequest) {
  try {
    // 解析請求
    const body: GeneratePredictionRequest = await request.json();
    const { hazardId, sceneAnalysisId, petType } = body;

    // 驗證輸入
    if (!hazardId || !sceneAnalysisId || !petType) {
      return NextResponse.json({
        success: false,
        error: {
          code: 'INVALID_REQUEST',
          message: '缺少必要參數',
        },
      } as ApiError, { status: 400 });
    }

    // 檢查環境變量
    const replicateApiKey = process.env.REPLICATE_API_KEY;
    if (!replicateApiKey) {
      console.warn('Replicate API key not found, returning mock data');
      // 在開發環境中返回模擬數據
      if (process.env.NODE_ENV === 'development') {
        const mockPrediction = generateMockPrediction(petType);
        return NextResponse.json({
          success: true,
          data: mockPrediction,
        } as GeneratePredictionResponse);
      }

      return NextResponse.json({
        success: false,
        error: {
          code: 'MISSING_API_KEY',
          message: 'Replicate API key 未配置',
        },
      } as ApiError, { status: 500 });
    }

    // 生成預測圖 Prompt
    const prompt = generatePredictionImagePrompt({
      itemName: 'hazard item', // 實際應用中應從數據庫獲取
      petType,
      destructionScenario: 'the item has been destroyed by the pet',
      locationContext: 'in a home environment',
    });

    // 調用 Replicate API (使用 Flux-Schnell 模型)
    const response = await fetch('https://api.replicate.com/v1/predictions', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${replicateApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        version: 'flux-schnell', // 或其他適合的模型版本
        input: {
          prompt,
          num_outputs: 1,
          aspect_ratio: '16:9',
          output_format: 'jpg',
          output_quality: 90,
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Replicate API error:', errorData);

      return NextResponse.json({
        success: false,
        error: {
          code: 'REPLICATE_API_ERROR',
          message: '圖片生成 API 調用失敗',
          details: errorData,
        },
      } as ApiError, { status: response.status });
    }

    const prediction = await response.json();

    // 等待生成完成（通常需要幾秒鐘）
    let result = prediction;
    let attempts = 0;
    const maxAttempts = 30; // 最多等待 30 秒

    while (result.status !== 'succeeded' && result.status !== 'failed' && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 1000));

      const statusResponse = await fetch(`https://api.replicate.com/v1/predictions/${result.id}`, {
        headers: {
          'Authorization': `Token ${replicateApiKey}`,
        },
      });

      result = await statusResponse.json();
      attempts++;
    }

    if (result.status !== 'succeeded') {
      return NextResponse.json({
        success: false,
        error: {
          code: 'GENERATION_FAILED',
          message: '圖片生成失敗或超時',
          details: result,
        },
      } as ApiError, { status: 500 });
    }

    // 返回生成的圖片 URL
    return NextResponse.json({
      success: true,
      data: {
        predictionImageUrl: result.output[0],
        description: `AI 生成的 ${petType === 'dog' ? '狗狗' : '貓咪'}破壞預測圖`,
      },
    } as GeneratePredictionResponse);

  } catch (error) {
    console.error('Generate prediction API error:', error);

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

function generateMockPrediction(petType: 'dog' | 'cat') {
  // 返回示例圖片 URL（實際應用中應該返回生成的圖片）
  const mockImages = {
    dog: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop',
    cat: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=600&fit=crop',
  };

  return {
    predictionImageUrl: mockImages[petType],
    description: petType === 'dog'
      ? 'AI 生成的狗狗破壞預測圖：被咬斷的電線 + 無辜表情的狗狗'
      : 'AI 生成的貓咪破壞預測圖：破碎的杯子 + 貓咪「不是我幹的」表情',
  };
}
