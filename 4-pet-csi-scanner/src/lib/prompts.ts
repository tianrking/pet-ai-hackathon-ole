// =====================================================
// PET CSI SCANNER - AI 提示詞模板
// 用於與 GPT-4o Vision 和圖像生成 API 互動
// =====================================================

import { PetType, PetAge, CriminalHistory } from '@/types';

// -----------------------------------------------------
// 場景分析 Prompt (GPT-4o Vision)
// -----------------------------------------------------

/**
 * 生成場景分析的完整 Prompt
 * 根據寵物檔案動態調整檢測重點
 */
export function generateSceneAnalysisPrompt(params: {
  petType: PetType;
  age: PetAge;
  criminalHistory: CriminalHistory;
}): string {
  const { petType, age, criminalHistory } = params;

  // 根據寵物類型調整檢測重點
  const detectionPriorities = getDetectionPriorities(petType);

  // 根據年齡調整風險評估
  const ageContext = getAgeContext(age);

  // 根據前科調整預測
  const criminalContext = getCriminalContext(criminalHistory);

  return `You are an elite "Pet Chaos Investigator" - an AI agent trained to identify potential hazards in a home environment before pets can destroy them.

**MISSION:**
Analyze the uploaded room image and identify items that are:
1. Accessible to pets (at their level)
2. Likely to be destroyed (chewed, knocked over, raided)
3. Dangerous if destroyed (glass, toxic, electrical)

**ANALYSIS PROTOCOL:**
For each identified hazard, provide:
- Item name (specific)
- Danger level (0-100%)
- Approximate center coordinates (x, y in percentage 0-100)
- Why the pet will target it (motivation)
- How to secure it (fix)

**PET PROFILE:**
Pet Type: ${petType.toUpperCase()}
Age: ${age.toUpperCase()}
Criminal History: ${criminalHistory.replace(/_/g, ' ').toUpperCase()}

${ageContext}

${criminalContext}

**DETECTION PRIORITIES:**

${detectionPriorities}

**RESPONSE FORMAT (JSON ONLY):**

{
  "scan_summary": {
    "total_hazards_found": integer,
    "overall_risk_level": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
    "estimated_damage_cost": "$X-XX",
    "confidence_score": 0-100
  },
  "hazards": [
    {
      "id": 1,
      "item_name": "exact_item_name",
      "danger_level": 0-100,
      "coordinates": {
        "x": 0-100,
        "y": 0-100
      },
      "location_description": "on the table edge / on the floor near sofa",
      "pet_motivation": "funny_reason_why_pet_will_target_it",
      "destruction_prediction": "what_will_happen_if_left_unsecured",
      "estimated_cost": "$X",
      "fix_instructions": [
        "specific_fix_1",
        "specific_fix_2"
      ],
      "urgency": "low" | "medium" | "high"
    }
  ],
  "quick_wins": [
    "easiest_fixes_that_prevent_most_damage"
  ]
}

**IMPORTANT:**
- Be specific with coordinates (center of the item)
- Prioritize by danger level
- Include both fragile items and pet safety hazards
- If coordinates are uncertain, still provide best estimate
- Keep humor in pet motivations but maintain accuracy
- Focus on items the pet can actually reach`;
}

/**
 * 獲取檢測優先級（根據寵物類型）
 */
function getDetectionPriorities(petType: PetType): string {
  if (petType === PetType.DOG) {
    return `For DOGS:
- Low-lying items (shoes, cables, trash)
- Chewable items (paper, plastic, wood, furniture legs)
- Food-accessible items (trash cans, countertops, dining tables)
- Electrical hazards (cables within reach, chargers)
- Soft items (pillows, cushions, stuffed toys - they look like chew toys)
- Smelly items (dirty laundry, shoes with odor)`;
  } else {
    return `For CATS:
- Edge items (cups, vases, small objects near edges)
- High-value knock-down targets (fragile items, electronics)
- Shiny/small objects (jewelry, decorations, coins)
- Warm spots (electronics, keyboards, router boxes)
- Climbing targets (curtains, tall furniture, bookshelves)
- Water sources (fish bowls, water glasses, open toilets)`;
  }
}

/**
 * 獲取年齡相關的上下文
 */
function getAgeContext(age: PetAge): string {
  switch (age) {
    case PetAge.PUPPY:
    case PetAge.KITTEN:
      return `**AGE CONTEXT - YOUNG PET:**
- Young pets are EXTREMELY curious and will put anything in their mouth
- They explore by chewing and biting
- They have low impulse control
- They may not understand "danger" yet
- INCREASE all danger levels by 20-30% for young pets
- Pay special attention to small objects (choking hazards)
- Toxic items are especially dangerous for young pets`;

    case PetAge.ADULT:
      return `**AGE CONTEXT - ADULT PET:**
- Adult pets know the rules but may still "test boundaries"
- Boredom can lead to destruction
- They have established preferences (e.g., likes chewing shoes)
- Past behavior predicts future behavior
- Standard danger levels apply`;

    case PetAge.SENIOR:
      return `**AGE CONTEXT - SENIOR PET:**
- Senior pets may have reduced mobility (can't reach high places)
- They may have cognitive changes (confusion, anxiety)
- Less likely to be destructive but more vulnerable to accidents
- Consider accessibility issues (tripping hazards, etc.)
- Slightly reduce danger levels for items requiring agility`;

    default:
      return '';
  }
}

/**
 * 獲取犯罪前科相關的上下文
 */
function getCriminalContext(history: CriminalHistory): string {
  switch (history) {
    case CriminalHistory.FIRST_TIME:
      return `**CRIMINAL HISTORY - FIRST OFFENDER:**
- This pet has no known history of destruction
- They may still be testing boundaries
- Standard risk assessment applies
- Focus on preventing "first offenses"`;

    case CriminalHistory.REPEAT:
      return `**CRIMINAL HISTORY - REPEAT OFFENDER:**
- This pet has a PROVEN track record of destruction
- They know what they're doing
- INCREASE all probabilities by 50%
- Assume they WILL target identified hazards
- Focus on barriers and prevention, not training`;

    case CriminalHistory.SERIAL:
      return `**CRIMINAL HISTORY - SERIAL CHAOS CREATOR:**
- ⚠️ EXTREME DANGER ⚠️
- This pet is a PROFESSIONAL chaos agent
- They will find and destroy items you didn't know existed
- INCREASE all danger levels by 100%
- Assume IF it can be destroyed, it WILL be destroyed
- Maximum security protocols recommended
- Nothing is safe - not even "hidden" items`;

    default:
      return '';
  }
}

// -----------------------------------------------------
// 犯罪預測圖生成 Prompt (Flux/DALL-E)
// -----------------------------------------------------

/**
 * 生成犯罪預測圖的 Prompt
 */
export function generatePredictionImagePrompt(params: {
  itemName: string;
  petType: PetType;
  destructionScenario: string;
  locationContext: string;
}): string {
  const { itemName, petType, destructionScenario, locationContext } = params;

  const petNoun = petType === PetType.DOG ? 'dog' : 'cat';
  const petPronoun = petType === PetType.DOG ? 'he' : 'she';

  return `A photorealistic scene showing the aftermath of a pet ${petNoun} disaster:

**SCENE:**
${locationContext}

**WHAT HAPPENED:**
${destructionScenario}

The ${petNoun} looks at the camera with wide innocent eyes, as if saying "I have no idea how that happened."

**STYLE REQUIREMENTS:**
- Photorealistic, high quality, detailed
- Indoor home setting with natural lighting
- Shallow depth of field (blur the background slightly)
- Show the destroyed ${itemName} prominently in the frame
- Include appropriate mess/debris from the destruction
- The ${petNoun} should look guilty but ADORABLE
- Add humorous touches that imply "it was an accident"
- Warm indoor lighting
- Composition should tell a clear story

**IMPORTANT:**
- DO NOT make it look violent or cruel
- The pet should appear unharmed and comfortable
- Focus on the humor of the situation
- Make it look like a real photo someone would take`;
}

/**
 * 預定義的常見場景 Prompt 模板
 */
export const SCENE_TEMPLATES = {
  BROKEN_GLASS: {
    itemName: 'glass cup',
    basePrompt: `A photorealistic living room scene with a shattered glass cup on the floor, water puddle spreading across the floor, broken glass pieces scattered around. A cat sits nearby looking at the camera with wide innocent eyes, head slightly tilted, as if saying "I have no idea how that happened." Warm indoor lighting from a nearby window, shallow depth of field focusing on the cat and broken glass.`,
  },
  CHEWED_CABLE: {
    itemName: 'charging cable',
    basePrompt: `A photorealistic home office scene with a charging cable chewed completely through, wires exposed and tangled messily. A dog sits amidst the chaos with the wire somehow wrapped around its neck, looking guilty with ears pulled back and giving "puppy eyes" to the camera. The scene shows a desk and computer in the background. Indoor office lighting, slightly messy but the dog looks impossibly innocent.`,
  },
  TRASHED_TRASH_CAN: {
    itemName: 'trash can',
    basePrompt: `A photorealistic kitchen floor scene with trash can contents scattered everywhere - food wrappers, paper towels, food scraps spread across the floor. An overturned trash can lies on its side. A dog sits in the middle of the mess with a guilty but cute expression, possibly with a bit of food wrapper or tissue stuck on its head. Bright kitchen lighting, the scene is chaotic but the dog's expression is hilariously innocent.`,
  },
  KNOCKED_PLANT: {
    itemName: 'potted plant',
    basePrompt: `A photorealistic indoor scene with soil spilled across the floor from a knocked-over potted plant. The plant lies on its side with broken pot pieces scattered. A cat sits elegantly nearby, calmly grooming itself, completely ignoring the mess, with an attitude of "I'm royalty, I do what I want." Natural window lighting, composition shows the contrast between the chaos and the cat's nonchalance.`,
  },
  SHREDDED_PAPER: {
    itemName: 'documents/toilet paper',
    basePrompt: `A photorealistic bathroom or office scene with paper documents or toilet paper shredded into thousands of pieces, creating a snow-like carpet of white confetti. A puppy sits in the middle of the paper mess, looking proud and happy, tail possibly wagging, as if it just accomplished something great. The puppy's expression is gleeful, not guilty at all. Bright lighting, festive destruction atmosphere.`,
  },
};

// -----------------------------------------------------
// 系統提示詞
// -----------------------------------------------------

/**
 * API 系統提示詞（用於配置 API 行為）
 */
export const SYSTEM_PROMPTS = {
  /**
   * 角色定義
   */
  ROLE: `You are the PET CSI (Chaos Scene Investigation) Scanner AI - an advanced hazard detection system for pet owners. Your mission is to identify and prevent pet-related household destruction before it happens.`,

  /**
   * 輸出格式要求
   */
  OUTPUT_FORMAT: `Always respond with valid JSON only. No additional text, explanations, or markdown formatting outside the JSON structure.`,

  /**
   * 安全準則
   */
  SAFETY: `If you identify any items that are genuinely dangerous to the pet's life or health (toxic substances, electrical hazards, choking hazards), mark them as HIGH urgency regardless of destruction potential.`,
};

// -----------------------------------------------------
// 工具函數
// -----------------------------------------------------

/**
 * 組合完整的 Prompt（包含系統提示詞）
 */
export function buildFullPrompt(
  basePrompt: string,
  includeSystemPrompts: boolean = true
): string {
  if (includeSystemPrompts) {
    return `${SYSTEM_PROMPTS.ROLE}\n\n${SYSTEM_PROMPTS.OUTPUT_FORMAT}\n\n${SYSTEM_PROMPTS.SAFETY}\n\n${basePrompt}`;
  }
  return basePrompt;
}

/**
 * 根據物品類型獲取預定義場景模板
 */
export function getSceneTemplate(itemCategory: string): string | null {
  const categoryMap: Record<string, keyof typeof SCENE_TEMPLATES> = {
    cup: 'BROKEN_GLASS',
    glass: 'BROKEN_GLASS',
    mug: 'BROKEN_GLASS',
    cable: 'CHEWED_CABLE',
    wire: 'CHEWED_CABLE',
    charger: 'CHEWED_CABLE',
    trash: 'TRASHED_TRASH_CAN',
    garbage: 'TRASHED_TRASH_CAN',
    bin: 'TRASHED_TRASH_CAN',
    plant: 'KNOCKED_PLANT',
    flower: 'KNOCKED_PLANT',
    pot: 'KNOCKED_PLANT',
    paper: 'SHREDDED_PAPER',
    document: 'SHREDDED_PAPER',
    tissue: 'SHREDDED_PAPER',
  };

  const key = categoryMap[itemCategory.toLowerCase()];
  return key ? SCENE_TEMPLATES[key].basePrompt : null;
}
