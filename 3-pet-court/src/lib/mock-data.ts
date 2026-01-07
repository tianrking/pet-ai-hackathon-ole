import {
  Case,
  CaseStatus,
  CaseType,
  PetSpecies,
  Evidence,
  EvidenceAnalysis,
  DamageLevel,
  DestructionPattern,
  Motive,
  DefenseArgument,
  DefenseStyle,
  Verdict,
  VerdictType,
  PunishmentType,
  TrainingPlan,
} from "@/types";
import { generateId, generateCaseNumber } from "./constants";

/**
 * 生成模擬證據分析數據
 */
export function generateMockEvidenceAnalysis(
  caseType: CaseType
): EvidenceAnalysis {
  return {
    caseNumber: generateCaseNumber(),
    itemIdentified: {
      name: "slippers",
      category: "footwear",
      confidence: 0.95,
    },
    damageAssessment: {
      level: DamageLevel.MODERATE,
      percentage: 60,
      patterns: [DestructionPattern.BITE_MARKS, DestructionPattern.CHEWED],
      affectedAreas: ["heel", "toe", "upper"],
    },
    suspectAnalysis: {
      visibleInPhoto: false,
      species: "dog",
      estimatedAge: "adolescent",
      size: "medium",
      confidence: 0.75,
    },
    timing: {
      estimated: "recent",
      confidence: 0.6,
    },
    behavioralAnalysis: {
      likelyMotives: [Motive.TEETHING, Motive.BOREDOM],
      suspectAgeStage: "adolescent",
      severityCategory: "accident",
    },
    confidence: 85,
    humorousCommentary: "這雙拖鞋顯然是在誘惑無辜的狗狗！牠們就躺在那裡，看起來那麼美味...",
    analyzedAt: new Date(),
  };
}

/**
 * 生成模擬辯護論點
 */
export function generateMockDefenseArgument(
  caseType: CaseType,
  petName: string
): DefenseArgument {
  const styles = [
    DefenseStyle.DENIAL,
    DefenseStyle.SCIENTIFIC,
    DefenseStyle.EMOTIONAL,
    DefenseStyle.VICTIM_BLAMING,
    DefenseStyle.MISUNDERSTANDING,
  ];

  const selectedStyle = styles[Math.floor(Math.random() * styles.length)];

  const defensesByStyle = {
    [DefenseStyle.DENIAL]: {
      openingStatement: `法官大人！請聽我說！我的客戶${petName}是無辜的！`,
      mainArguments: [
        "案發時我的客戶正在睡覺，有攝像頭證據",
        "真正的嫌疑犯可能是隔壁的貓",
        "這雙拖鞋本身就是有缺陷的產品",
      ],
      closingStatement: "因此，本律師認為我的客戶${petName}完全無罪！",
    },
    [DefenseStyle.SCIENTIFIC]: {
      openingStatement: `根據《犬類行為學》第23章第5條，青少年犬隻由於荷爾蒙分泌旺盛，必須透過咀嚼行為來舒緩壓力。`,
      mainArguments: [
        "我的客戶目前處於換牙期，牙齦癢是生理現象",
        "研究顯示，若不讓他咬拖鞋，他可能會咬家具或電線",
        "這是生物學本能，不是故意的",
      ],
      closingStatement: "所以，本律師認為我的客戶不僅無罪，還應該獲得『咬拖鞋英雄獎』！",
    },
    [DefenseStyle.EMOTIONAL]: {
      openingStatement: `法官大人...${petName}從小就是一個乖孩子...`,
      mainArguments: [
        "他每天等主人下班，等到太陽下山、月亮升起",
        "他只是太愛主人了，想幫忙保管這雙漂亮的拖鞋",
        "他沒有惡意...他只是...還是個孩子",
      ],
      closingStatement: "請法官大人給這個無辜的孩子一個機會...",
    },
    [DefenseStyle.VICTIM_BLAMING]: {
      openingStatement: `法官大人！是拖鞋先動手的！`,
      mainArguments: [
        "這雙拖鞋就躺在那裡，誘惑我的客戶去咬它",
        "如果主人把拖鞋收好，這件事就不會發生",
        "這是主人的疏忽，不是狗狗的錯！",
      ],
      closingStatement: "因此，真正的被告應該是那雙拖鞋和牠的主人！",
    },
    [DefenseStyle.MISUNDERSTANDING]: {
      openingStatement: `法官大人！這只是一個可愛的誤會！`,
      mainArguments: [
        `${petName}以為這是一個新的咀嚼玩具`,
        "主人從來沒有教過他什麼能咬、什麼不能咬",
        "他以為自己在幫忙清理鞋子呢！",
      ],
      closingStatement: "這是溝通問題，不是犯罪！請判決無罪！",
    },
  };

  const defenseContent = defensesByStyle[selectedStyle];

  return {
    id: generateId(),
    caseId: generateId(),
    style: selectedStyle,
    voiceStyle: {
      id: "mock_voice",
      name: "Mock Voice",
      gender: "male",
      age: "young",
      pitch: 1.1,
      rate: 1.0,
      emotion: "neutral",
    },
    openingStatement: defenseContent.openingStatement,
    mainArguments: defenseContent.mainArguments,
    closingStatement: defenseContent.closingStatement,
    humorLevel: "high",
    estimatedDuration: 20,
    generatedAt: new Date(),
  };
}

/**
 * 生成模擬判決
 */
export function generateMockVerdict(
  caseType: CaseType,
  petName: string,
  petAge: number
): Verdict {
  const isYoung = petAge < 12; // Less than 1 year

  return {
    id: generateId(),
    caseId: generateId(),
    caseNumber: generateCaseNumber(),
    issuedAt: new Date(),
    verdict: {
      type: isYoung ? VerdictType.GUILTY_WITH_PROBATION : VerdictType.GUILTY,
      guilty: true,
      reasoning: `考慮到被告${petName}年幼（${petAge}個月大），且係初犯，本庭認為被告的行為雖然造成損害，但動機出於生理需求（換牙期）而非惡意破壞。`,
      mitigatingFactors: [
        "初犯，無前科",
        "年幼，處於換牙期",
        "主人有監管疏失",
      ],
      aggravatingFactors: [],
    },
    punishment: {
      type: PunishmentType.TIME_OUT,
      description: "溫和訓斥並罰站10分鐘",
      duration: "10 minutes",
      severity: "light",
    },
    behavioralCorrections: {
      rootCause: "teething",
      immediateActions: [
        "購買冷凍牙膠或專用咀嚼玩具",
        "每天至少2次30分鐘的運動",
        "使用苦蘋果噴霧保護拖鞋等物品",
      ],
      trainingPlan: {
        duration: "14天",
        phases: [
          {
            name: "基礎指令訓練",
            duration: "第1-3天",
            days: "Day 1-3",
            tasks: ["教導『不咬』指令", "練習『Leave it』指令", "建立正向連結"],
            goals: ["寵物能聽懂基本指令", "建立正向互動模式"],
          },
          {
            name: "實作演練",
            duration: "第4-7天",
            days: "Day 4-7",
            tasks: [
              "故意放置拖鞋，測試指令",
              "即時獎勵正確行為",
              "冷靜處理錯誤行為",
            ],
            goals: ["在真實場景中遵守指令", "建立長期記憶"],
          },
          {
            name: "鞏固訓練",
            duration: "第8-14天",
            days: "Day 8-14",
            tasks: [
              "在不同時間、地點練習",
              "增加誘惑物種類",
              "持續正向強化",
            ],
            goals: ["在任何情況下都能遵守指令", "形成良好習慣"],
          },
        ],
        recommendedMethods: [
          "正向強化（獎勵正確行為）",
          "轉移注意力（提供合適的替代品）",
          "環境管理（收好易被咬壞的物品）",
        ],
        successCriteria: [
          "連續7天無咬壞物品行為",
          "聽到指令後能立即停止",
          "主動使用咀嚼玩具",
        ],
      },
      preventionStrategies: [
        "把鞋子、衣服等物品收在櫃子或籃子裡",
        "提供足夠數量和種類的合法咀嚼玩具",
        "出門前給予足夠運動，消耗精力",
        "使用防咬噴霧保護重要物品",
      ],
    },
    resources: {
      recommendedReading: [
        "《青少年犬行為指南》- Don Sullivan",
        "《正向訓練101》- Ian Dunbar",
        "《狗狗在想什麼》- Patricia McConnell",
      ],
      videoTutorials: [
        "如何教導『Leave It』指令",
        "青少年犬行為管理技巧",
        "正向訓練方法入門",
      ],
      whenToVet:
        "若咬壞行為伴隨攻擊性、焦慮症狀，或持續超過4週訓練無改善，建議諮詢專業行為醫師。",
    },
    judgeClosingStatement: `本庭希望被告${petName}改過自新，下次不要咬拖鞋了。退庭！`,
    confidence: 90,
  };
}

/**
 * 生成模擬案例
 */
export function generateMockCase(petName: string, caseType: CaseType): Case {
  const caseId = generateId();
  const caseNumber = generateCaseNumber();

  return {
    id: caseId,
    caseNumber,
    status: CaseStatus.COMPLETED,
    type: caseType,
    pet: {
      name: petName,
      species: PetSpecies.DOG,
      breed: "金毛尋回犬",
      age: 8,
      ageUnit: "months",
    },
    evidence: {
      id: generateId(),
      caseId,
      imageUrl: "/placeholder-evidence.jpg",
      thumbnailUrl: "/placeholder-thumb.jpg",
      originalFilename: "evidence.jpg",
      fileSize: 1024000,
      dimensions: { width: 1920, height: 1080 },
      uploadedAt: new Date(),
      analysis: generateMockEvidenceAnalysis(caseType),
    },
    defense: generateMockDefenseArgument(caseType, petName),
    verdict: generateMockVerdict(caseType, petName, 8),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}
