import type { FoodAnalysisResult, AnalysisRequest } from '@/types';

// 安全食物數據
export const mockSafeResults: FoodAnalysisResult[] = [
  {
    foodName: '水煮雞胸肉',
    isSafe: true,
    dangerLevel: 'safe',
    confidence: 0.95,
    nutritionalBenefits: [
      '高蛋白、低脂肪',
      '必需氨基酸完整',
      '易消化吸收',
      '適合腸胃敏感的寵物'
    ],
    portionRecommendation: '約掌心大小，切碎後餵食',
    michelinReview: {
      dishName: 'Poulet de Main Maison',
      review: '精選市場當日鮮肉，佐以鏟屎官的手掌餘溫。口感嫩滑，低脂健康，是毛小孩的米其林三星享受。',
      servingSuggestion: '最佳品嚐溫度：室溫。建議以手捧式餵食，邊吃邊誇獎效果加倍。',
      nutritionalHighlight: '蛋白質含量高達31g/100g，脂肪僅1.5g/100g，是肌肉維護與體重控制的理想選擇。',
      stars: 3
    }
  },
  {
    foodName: '蒸鮭魚',
    isSafe: true,
    dangerLevel: 'safe',
    confidence: 0.93,
    nutritionalBenefits: [
      '富含Omega-3脂肪酸',
      '促進皮膚毛髮健康',
      '抗炎作用',
      '增強免疫力'
    ],
    portionRecommendation: '去刺後餵食，每次不超過50g',
    michelinReview: {
      dishName: 'Saumon Royal à la Vapeur',
      review: '深海鮭魚的精華，在溫柔的蒸氣中鎖住所有營養。粉嫩肉質散發著海洋的芬芳，是寵物界的米其林海鮮料理。',
      servingSuggestion: '務必去除所有魚刺。搭配少量糙米營養更均衡。',
      nutritionalHighlight: '豐富的Omega-3脂肪酸（EPA和DHA），對關節健康、皮毛光澤有顯著效果。',
      stars: 3
    }
  },
  {
    foodName: '烤南瓜',
    isSafe: true,
    dangerLevel: 'safe',
    confidence: 0.91,
    nutritionalBenefits: [
      '富含膳食纖維',
      '促進腸道健康',
      '維生素A豐富',
      '低熱量'
    ],
    portionRecommendation: '每次1-2湯匙，可作為零食或拌飯',
    michelinReview: {
      dishName: 'Potimarron Rôti d\'Automne',
      review: '秋日的金色寶藏，經過慢火烘烤後釋放天然甜味。綿密口感如雲朵般輕盈，是腸胃健康的美味守護者。',
      servingSuggestion: '適量即可，過量可能導致軟便。建議與蛋白質搭配食用。',
      nutritionalHighlight: '富含β-胡蘿蔔素和纖維，有助消化健康和免疫力提升。',
      stars: 2
    }
  },
  {
    foodName: '胡蘿蔔',
    isSafe: true,
    dangerLevel: 'safe',
    confidence: 0.89,
    nutritionalBenefits: [
      '維生素A豐富',
      '有益視力',
      '低熱量',
      '有助牙齒清潔'
    ],
    portionRecommendation: '切成小塊或條狀，適合作為訓練獎勵',
    michelinReview: {
      dishName: 'Carottes Glacées à l\'Ancienne',
      review: '大地的橙色寶石，爽脆口感帶著天然甘甜。不僅滿足味蕾，更是一道護眼美餐。',
      servingSuggestion: '可生食或蒸熟。生食有助牙齒清潔，蒸熟更易消化。',
      nutritionalHighlight: 'β-胡蘿蔔素含量豐富，轉化為維生素A，對視力和皮膚健康極佳。',
      stars: 2
    }
  }
];

// 危險食物數據
export const mockDangerousResults: FoodAnalysisResult[] = [
  {
    foodName: '葡萄',
    isSafe: false,
    dangerLevel: 'critical',
    confidence: 0.95,
    toxicReasons: [
      '葡萄含有未知毒素',
      '可導致急性腎衰竭',
      '無特效解毒劑',
      '貓狗都極度危險'
    ],
    symptoms: [
      '嘔吐（食後6-12小時）',
      '腹瀉、腹痛',
      '食欲不振',
      '脱水',
      '尿量減少（腎衰竭徵象）',
      '虛弱、嗜睡'
    ],
    lethalDose: '每公斤體重 10-20 顆葡萄'
  },
  {
    foodName: '黑巧克力',
    isSafe: false,
    dangerLevel: 'critical',
    confidence: 0.98,
    toxicReasons: [
      '含有可可鹼（Theobromine）',
      '中樞神經系統刺激劑',
      '狗狗無法有效代謝',
      '高濃度可可粉極危險'
    ],
    symptoms: [
      '嘔吐、腹瀉',
      '過度興奮、顫抖',
      '心率異常',
      '癫痫發作',
      '嚴重時導致死亡'
    ],
    lethalDose: '烘焙巧克力：每公斤2.5g；牛奶巧克力：每公斤50g'
  },
  {
    foodName: '洋蔥',
    isSafe: false,
    dangerLevel: 'high',
    confidence: 0.92,
    toxicReasons: [
      '含硫化物',
      '破壞紅血球',
      '導致溶血性貧血',
      '貓特別敏感'
    ],
    symptoms: [
      '虛弱、嗜睡',
      '牙齦蒼白',
      '尿液深色',
      '呼吸困難',
      '貓咪反應更強烈'
    ],
    lethalDose: '每公斤15-30g'
  },
  {
    foodName: '大蒜',
    isSafe: false,
    dangerLevel: 'high',
    confidence: 0.94,
    toxicReasons: [
      '比洋蔥毒性更強',
      '含硫化物濃度更高',
      '破壞紅血球',
      '長期少量攝入也危險'
    ],
    symptoms: [
      '溶血性貧血',
      '虛弱、嘔吐',
      '牙龈蒼白',
      '尿液深紅色'
    ],
    lethalDose: '每公斤5-10g'
  },
  {
    foodName: '夏威夷豆',
    isSafe: false,
    dangerLevel: 'critical',
    confidence: 0.90,
    toxicReasons: [
      '含未知毒素',
      '導致後肢無力',
      '引起發燒、關節痛',
      '僅對狗狗危險'
    ],
    symptoms: [
      '後肢無力、癱瘓',
      '發燒（體溫超過40℃）',
      '關節疼痛',
      '腹痛、嘔吐'
    ],
    lethalDose: '僅需數顆即可引發症狀'
  },
  {
    foodName: '木糖醇製品',
    isSafe: false,
    dangerLevel: 'critical',
    confidence: 0.96,
    toxicReasons: [
      '導致嚴重低血糖',
      '引發肝衰竭',
      '凝血功能異常',
      '常見於口香糖、糖果'
    ],
    symptoms: [
      '嘔吐、虛弱',
      '共濟失調（步態不穩）',
      '癲癇發作',
      '肝衰竭徵象'
    ],
    lethalDose: '僅需0.1-0.5g/kg即可導致低血糖，3g/kg可致死'
  }
];

// 模擬延遲
export const mockDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 模擬食物分析 API
export async function mockAnalyzeFood(request: AnalysisRequest): Promise<FoodAnalysisResult> {
  // 模擬 2 秒分析時間
  await mockDelay(2000);

  // 隨機返回安全或危險結果（70% 概率安全）
  const isSafe = Math.random() > 0.3;

  if (isSafe) {
    const randomIndex = Math.floor(Math.random() * mockSafeResults.length);
    return mockSafeResults[randomIndex];
  } else {
    const randomIndex = Math.floor(Math.random() * mockDangerousResults.length);
    return mockDangerousResults[randomIndex];
  }
}

// 根據食物名稱獲取特定結果（用於演示）
export function getMockResultByName(foodName: string): FoodAnalysisResult | null {
  const allResults = [...mockSafeResults, ...mockDangerousResults];
  return allResults.find(result => result.foodName === foodName) || null;
}
