// 智能選品引擎 - 基於 AI 評分自動選擇最佳商品組合

import { prisma } from './prisma'
import { scoreProduct, scoreProducts } from './scoring'
import type { ProductScoringInput, ProductScores } from './scoring'

export interface SelectionCriteria {
  // 使用者偏好
  style: string
  budgetMin: number
  budgetMax: number
  colorPreferences?: string[]
  materialPreferences?: string[]

  // 房間資訊
  roomWidth: number
  roomHeight: number
  roomDepth: number
  spaceUsage: string

  // 選品設定
  itemsPerSet?: number // 每組商品數量（預設 5-8）
}

export interface ProductWithScores extends ProductScores {
  id: string
  title: string
  price: number
  currency: string
  imageUrl: string
  category: string
  material?: string
  style?: string
  width?: number
  height?: number
  depth?: number
  weight?: number
  rating?: number
  reviews?: number
  sold?: number
  flatPack?: boolean
  externalUrl?: string
  source?: string
}

export interface ProductSet {
  variant: 'budget' | 'standard' | 'premium'
  products: ProductWithScores[]
  totalCost: number
  avgPopularity: number
  avgDurability: number // 100 - durabilityRisk
  avgShippingScore: number // 100 - shippingRisk
  avgSizeMatch: number
  overallScore: number
}

/**
 * 智能選品 - 根據條件選擇最佳商品組合
 */
export async function smartProductSelection(
  criteria: SelectionCriteria
): Promise<{
  budgetSet: ProductSet
  standardSet: ProductSet
  premiumSet: ProductSet
}> {
  const {
    style,
    budgetMin,
    budgetMax,
    colorPreferences = [],
    materialPreferences = [],
    roomWidth,
    roomHeight,
    roomDepth,
    spaceUsage,
    itemsPerSet = 6,
  } = criteria

  // 1. 查詢符合條件的所有商品
  const allProducts = await prisma.product.findMany({
    where: {
      price: {
        gte: budgetMin * 0.7, // 擴大範圍以包含 budget 版本
        lte: budgetMax * 1.3, // 擴大範圍以包含 premium 版本
      },
      // 如果指定風格，優先篩選（SQLite 不支援 mode 參數）
      ...(style && { style: { contains: style } }),
    },
    take: 200, // 限制查詢數量
  })

  // 2. 計算每個商品的評分
  const scoredProducts = allProducts.map(product => {
    const scores = scoreProduct({
      price: product.price,
      material: product.material || undefined,
      style: product.style || undefined,
      width: product.width || undefined,
      height: product.height || undefined,
      depth: product.depth || undefined,
      weight: product.weight || undefined,
      rating: product.rating || undefined,
      reviews: product.reviews || undefined,
      sold: product.sold || undefined,
      flatPack: product.flatPack || undefined,
      roomWidth,
      roomHeight,
      roomDepth,
    })

    return {
      id: product.id,
      title: product.title,
      price: product.price,
      currency: product.currency,
      imageUrl: JSON.parse(product.images)[0] || '',
      category: product.category,
      material: product.material || undefined,
      style: product.style || undefined,
      width: product.width || undefined,
      height: product.height || undefined,
      depth: product.depth || undefined,
      weight: product.weight || undefined,
      rating: product.rating || undefined,
      reviews: product.reviews || undefined,
      sold: product.sold || undefined,
      flatPack: product.flatPack || undefined,
      externalUrl: product.externalUrl || undefined,
      source: product.source || undefined,
      ...scores,
    }
  })

  // 3. 按分類分組
  const categorized: Record<string, ProductWithScores[]> = {}
  scoredProducts.forEach(product => {
    if (!categorized[product.category]) {
      categorized[product.category] = []
    }
    categorized[product.category].push(product)
  })

  // 4. 根據空間用途決定需要的家具類別
  const requiredCategories = getRequiredCategories(spaceUsage)

  // 5. 生成三個預算版本的商品組合
  const budgetSet = selectProductSet(
    categorized,
    requiredCategories,
    budgetMin * 0.85,
    budgetMin * 1.05,
    itemsPerSet,
    'budget'
  )

  const standardSet = selectProductSet(
    categorized,
    requiredCategories,
    budgetMin,
    budgetMax,
    itemsPerSet,
    'standard'
  )

  const premiumSet = selectProductSet(
    categorized,
    requiredCategories,
    budgetMax * 0.9,
    budgetMax * 1.15,
    itemsPerSet,
    'premium'
  )

  return {
    budgetSet,
    standardSet,
    premiumSet,
  }
}

/**
 * 根據空間用途決定需要的家具類別
 */
function getRequiredCategories(spaceUsage: string): string[] {
  const categoryMap: Record<string, string[]> = {
    '客廳': ['沙發', '茶几', '電視櫃', '邊桌', '置物櫃'],
    '臥室': ['床架', '床頭櫃', '衣櫃', '梳妝台', '邊桌'],
    '書房': ['書桌', '辦公椅', '書櫃', '檯燈', '置物櫃'],
    '餐廳': ['餐桌', '餐椅', '餐櫃', '吧台', '酒櫃'],
    '廚房': ['廚房櫃', '餐桌', '餐椅', '置物架', '吧台'],
    '兒童房': ['床架', '書桌', '玩具櫃', '書櫃', '衣櫃'],
    '工作室': ['工作桌', '辦公椅', '置物櫃', '展示架', '檯燈'],
  }

  return categoryMap[spaceUsage] || ['沙發', '桌子', '椅子', '櫃子', '置物架']
}

/**
 * 選擇商品組合
 */
function selectProductSet(
  categorized: Record<string, ProductWithScores[]>,
  requiredCategories: string[],
  minPrice: number,
  maxPrice: number,
  itemsPerSet: number,
  variant: 'budget' | 'standard' | 'premium'
): ProductSet {
  const selectedProducts: ProductWithScores[] = []
  const usedCategories = new Set<string>()

  // 首先從必需類別中選擇
  for (const category of requiredCategories) {
    if (selectedProducts.length >= itemsPerSet) break

    const candidates = categorized[category]?.filter(
      p => p.price >= minPrice * 0.5 && p.price <= maxPrice * 0.5
    ) || []

    if (candidates.length > 0) {
      // 按綜合評分排序
      candidates.sort((a, b) => b.overallScore - a.overallScore)
      selectedProducts.push(candidates[0])
      usedCategories.add(category)
    }
  }

  // 如果還需要更多商品，從其他類別補充
  if (selectedProducts.length < itemsPerSet) {
    const allCandidates = Object.values(categorized)
      .flat()
      .filter(p =>
        !usedCategories.has(p.category) &&
        p.price >= minPrice * 0.3 &&
        p.price <= maxPrice * 0.7
      )
      .sort((a, b) => b.overallScore - a.overallScore)

    const needed = itemsPerSet - selectedProducts.length
    selectedProducts.push(...allCandidates.slice(0, needed))
  }

  // 計算組合統計
  const totalCost = selectedProducts.reduce((sum, p) => sum + p.price, 0)
  const avgPopularity = average(selectedProducts.map(p => p.popularityScore))
  const avgDurability = average(selectedProducts.map(p => 100 - p.durabilityRisk))
  const avgShippingScore = average(selectedProducts.map(p => 100 - p.shippingRisk))
  const avgSizeMatch = average(selectedProducts.map(p => p.sizeMatchScore))
  const overallScore = average(selectedProducts.map(p => p.overallScore))

  return {
    variant,
    products: selectedProducts,
    totalCost,
    avgPopularity,
    avgDurability,
    avgShippingScore,
    avgSizeMatch,
    overallScore,
  }
}

/**
 * 計算平均值
 */
function average(numbers: number[]): number {
  if (numbers.length === 0) return 0
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length
}
