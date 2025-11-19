// Nano Banana AI API 整合

import type { NanoBananaRequest, NanoBananaResponse } from '@/types/ai-designer'

const API_KEY = process.env.NANO_BANANA_API_KEY
const API_URL = process.env.NANO_BANANA_API_URL || 'https://api.nanobanana.com/v1'

/**
 * 呼叫 Nano Banana AI 生成室內設計圖
 * @param request - AI 生成請求參數
 * @returns 生成的圖片 URLs
 */
export async function generateDesign(
  request: NanoBananaRequest
): Promise<NanoBananaResponse> {
  console.log('[Nano Banana] API_KEY:', API_KEY ? `${API_KEY.substring(0, 15)}...` : 'NOT SET')
  console.log('[Nano Banana] API_URL:', API_URL)
  console.log('[Nano Banana] Request prompt length:', request.prompt.length)
  console.log('[Nano Banana] Resolution:', request.resolution)

  if (!API_KEY) {
    console.error('[Nano Banana] ❌ API Key 未設定，請檢查 .env.local')
    throw new Error('NANO_BANANA_API_KEY 未設定')
  }

  try {
    console.log('[Nano Banana] 開始呼叫 API...')
    const response = await fetch(`${API_URL}/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        prompt: request.prompt,
        image: request.image,
        num_images: request.numImages || 3,
        resolution: request.resolution || { width: 3840, height: 2160 }, // 4K Ultra HD
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error(`[Nano Banana] ❌ API 回應錯誤 ${response.status}:`, error)
      throw new Error(`Nano Banana API 錯誤 ${response.status}: ${error}`)
    }

    const data = await response.json()
    console.log('[Nano Banana] ✓ API 呼叫成功，收到', data.images?.length || 0, '張圖片')
    return data as NanoBananaResponse
  } catch (error) {
    console.error('[Nano Banana] ❌ API 呼叫失敗:', error)
    throw error
  }
}

/**
 * 建立室內設計生成的 prompt（支援預算版本差異化）
 * @param style - 設計風格
 * @param colors - 配色偏好
 * @param spaceUsage - 空間用途
 * @param variant - 預算版本 ('budget' | 'standard' | 'premium')
 * @returns AI prompt 字串
 */
export function buildDesignPrompt(
  style: string,
  colors: string[],
  spaceUsage: string,
  variant?: 'budget' | 'standard' | 'premium'
): string {
  const colorStr = colors.length > 0 ? colors.join('、') : '自然色調'

  // 風格關鍵字映射
  const styleKeywords: Record<string, { en: string; zh: string; desc: string }> = {
    'modern': { en: 'modern minimalist', zh: '現代簡約', desc: 'clean lines, neutral tones, functional' },
    'nordic': { en: 'scandinavian', zh: '北歐風', desc: 'bright, natural materials, cozy' },
    'industrial': { en: 'industrial loft', zh: '工業風', desc: 'exposed brick, metal, raw textures' },
    'japanese': { en: 'japanese zen', zh: '日式禪意', desc: 'minimalist, natural wood, serene' },
    'chinese': { en: 'modern chinese', zh: '新中式', desc: 'traditional elements, elegant, sophisticated' },
    'american': { en: 'american country', zh: '美式鄉村', desc: 'warm, rustic, comfortable' },
  }

  // 空間關鍵字映射
  const spaceKeywords: Record<string, string> = {
    '客廳': 'living room',
    '臥室': 'bedroom',
    '書房': 'home office / study room',
    '餐廳': 'dining room',
    '廚房': 'kitchen',
    '兒童房': 'kids room',
    '工作室': 'studio / workspace',
  }

  const styleInfo = styleKeywords[style] || { en: 'interior design', zh: style, desc: 'beautiful, professional' }
  const spaceEn = spaceKeywords[spaceUsage] || spaceUsage

  // 根據預算版本調整 Prompt 細節
  let qualityLevel = ''
  let furnitureLevel = ''
  let materialLevel = ''

  if (variant === 'budget') {
    qualityLevel = 'practical and affordable'
    furnitureLevel = 'essential furniture pieces, smart space utilization'
    materialLevel = 'cost-effective materials, laminate and engineered wood'
  } else if (variant === 'premium') {
    qualityLevel = 'luxurious and high-end'
    furnitureLevel = 'premium designer furniture, sophisticated layout'
    materialLevel = 'premium materials, solid wood, marble, high-quality fabrics'
  } else {
    qualityLevel = 'well-balanced and tasteful'
    furnitureLevel = 'comfortable and stylish furniture'
    materialLevel = 'quality materials, natural finishes'
  }

  return `
Create a photorealistic ${styleInfo.en} style interior design for a ${spaceEn}.

Design Requirements:
- Style: ${styleInfo.en} (${styleInfo.desc})
- Space Type: ${spaceEn}
- Color Scheme: ${colorStr}
- Quality Level: ${qualityLevel}
- Furniture: ${furnitureLevel}
- Materials: ${materialLevel}

The design should include:
✓ Thoughtful furniture placement and layout
✓ Appropriate lighting design (ambient, task, accent)
✓ Decorative elements and accessories
✓ Proper color coordination
✓ Realistic textures and materials
✓ Professional interior photography quality

高品質室內設計渲染圖要求：
風格：${styleInfo.zh}（${styleInfo.desc}）
空間：${spaceUsage}
配色：${colorStr}
品質：${qualityLevel}
家具：${furnitureLevel}
材質：${materialLevel}

包含完整的家具擺設、照明設計、裝飾元素，專業攝影級別的效果圖。
  `.trim()
}

/**
 * 分析生成圖片中的家具位置 (簡化版，實際需要物件偵測 AI)
 * 目前回傳模擬資料
 */
export function detectFurniturePositions(imageUrl: string): Array<{
  position: { x: number; y: number }
  category: string
  confidence: number
}> {
  // TODO: 整合物件偵測 API (例如 YOLO, Google Vision API)
  // 目前回傳模擬資料
  return [
    { position: { x: 25, y: 30 }, category: 'sofa', confidence: 0.95 },
    { position: { x: 60, y: 40 }, category: 'table', confidence: 0.88 },
    { position: { x: 80, y: 25 }, category: 'lamp', confidence: 0.92 },
    { position: { x: 15, y: 70 }, category: 'chair', confidence: 0.85 },
  ]
}

export default {
  generateDesign,
  buildDesignPrompt,
  detectFurniturePositions,
}
