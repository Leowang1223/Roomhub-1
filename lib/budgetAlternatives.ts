// 預算替代方案演算法
// 根據風格、材質、價格找出類似商品的不同預算版本

import type { Furniture } from '@/types/furniture'
import type { BudgetAlternative } from '@/types/ai-designer'

/**
 * 計算兩個商品的風格相似度
 */
function calculateStyleSimilarity(item1: Furniture, item2: Furniture): number {
  const styles1 = item1.insights?.styles || []
  const styles2 = item2.insights?.styles || []

  if (styles1.length === 0 || styles2.length === 0) return 0

  const intersection = styles1.filter(style => styles2.includes(style))
  return intersection.length / Math.max(styles1.length, styles2.length)
}

/**
 * 計算兩個商品的材質相似度
 */
function calculateMaterialSimilarity(item1: Furniture, item2: Furniture): number {
  const materials1 = item1.insights?.materials || []
  const materials2 = item2.insights?.materials || []

  if (materials1.length === 0 || materials2.length === 0) return 0

  const intersection = materials1.filter(mat => materials2.includes(mat))
  return intersection.length / Math.max(materials1.length, materials2.length)
}

/**
 * 計算兩個商品的分類相似度
 */
function calculateCategorySimilarity(item1: Furniture, item2: Furniture): number {
  const cat1 = item1.category.toLowerCase()
  const cat2 = item2.category.toLowerCase()

  if (cat1 === cat2) return 1.0

  // 部分匹配
  if (cat1.includes(cat2) || cat2.includes(cat1)) return 0.7

  return 0
}

/**
 * 計算綜合相似度分數 (0-100)
 */
function calculateMatchScore(target: Furniture, candidate: Furniture): number {
  const styleScore = calculateStyleSimilarity(target, candidate) * 40
  const materialScore = calculateMaterialSimilarity(target, candidate) * 30
  const categoryScore = calculateCategorySimilarity(target, candidate) * 30

  return Math.round(styleScore + materialScore + categoryScore)
}

/**
 * 檢查價格是否在指定範圍內
 */
function isInPriceRange(
  price: number,
  targetPrice: number,
  rangePercent: number
): boolean {
  const minPrice = targetPrice * (1 - rangePercent)
  const maxPrice = targetPrice * (1 + rangePercent)
  return price >= minPrice && price <= maxPrice
}

/**
 * 找出預算替代方案
 * @param targetFurniture - 目標家具
 * @param catalog - 完整商品目錄
 * @param options - 選項
 * @returns 預算替代方案 (budget, standard, premium)
 */
export function findBudgetAlternatives(
  targetFurniture: Furniture,
  catalog: Furniture[],
  options?: {
    budgetRange?: number // -10% 預算範圍 (預設 0.1)
    premiumRange?: number // +15% 豪華範圍 (預設 0.15)
    minMatchScore?: number // 最低相似度分數 (預設 50)
  }
): {
  budget: BudgetAlternative | null
  standard: BudgetAlternative
  premium: BudgetAlternative | null
} {
  const {
    budgetRange = 0.1,
    premiumRange = 0.15,
    minMatchScore = 50,
  } = options || {}

  const targetPrice = targetFurniture.price

  // Standard 版本就是原商品
  const standard: BudgetAlternative = {
    id: targetFurniture.id,
    name: targetFurniture.name,
    price: targetFurniture.price,
    currency: targetFurniture.currency,
    imageUrl: targetFurniture.imageUrl,
    sourceName: targetFurniture.source?.name,
    description: targetFurniture.description,
    matchScore: 100,
  }

  // 篩選候選商品
  const candidates = catalog
    .filter(item => item.id !== targetFurniture.id) // 排除自己
    .map(item => ({
      furniture: item,
      matchScore: calculateMatchScore(targetFurniture, item),
    }))
    .filter(({ matchScore }) => matchScore >= minMatchScore)
    .sort((a, b) => b.matchScore - a.matchScore) // 依相似度排序

  // 找 Budget 版本 (-10% 價格)
  const budgetPrice = targetPrice * (1 - budgetRange)
  const budgetCandidates = candidates.filter(({ furniture }) =>
    isInPriceRange(furniture.price, budgetPrice, 0.05)
  )

  const budget: BudgetAlternative | null = budgetCandidates[0]
    ? {
        id: budgetCandidates[0].furniture.id,
        name: budgetCandidates[0].furniture.name,
        price: budgetCandidates[0].furniture.price,
        currency: budgetCandidates[0].furniture.currency,
        imageUrl: budgetCandidates[0].furniture.imageUrl,
        sourceName: budgetCandidates[0].furniture.source?.name,
        description: budgetCandidates[0].furniture.description,
        matchScore: budgetCandidates[0].matchScore,
      }
    : null

  // 找 Premium 版本 (+15% 價格)
  const premiumPrice = targetPrice * (1 + premiumRange)
  const premiumCandidates = candidates.filter(({ furniture }) =>
    isInPriceRange(furniture.price, premiumPrice, 0.05)
  )

  const premium: BudgetAlternative | null = premiumCandidates[0]
    ? {
        id: premiumCandidates[0].furniture.id,
        name: premiumCandidates[0].furniture.name,
        price: premiumCandidates[0].furniture.price,
        currency: premiumCandidates[0].furniture.currency,
        imageUrl: premiumCandidates[0].furniture.imageUrl,
        sourceName: premiumCandidates[0].furniture.source?.name,
        description: premiumCandidates[0].furniture.description,
        matchScore: premiumCandidates[0].matchScore,
      }
    : null

  return {
    budget,
    standard,
    premium,
  }
}

/**
 * 批次找出多個家具的預算替代方案
 */
export function findBulkBudgetAlternatives(
  furnitureList: Furniture[],
  catalog: Furniture[]
): Array<{
  original: Furniture
  alternatives: {
    budget: BudgetAlternative | null
    standard: BudgetAlternative
    premium: BudgetAlternative | null
  }
}> {
  return furnitureList.map(furniture => ({
    original: furniture,
    alternatives: findBudgetAlternatives(furniture, catalog),
  }))
}

/**
 * 計算套裝的總價
 */
export function calculateBundlePrice(
  alternatives: Array<{
    budget: BudgetAlternative | null
    standard: BudgetAlternative
    premium: BudgetAlternative | null
  }>,
  variant: 'budget' | 'standard' | 'premium'
): number {
  return alternatives.reduce((total, alt) => {
    const item = alt[variant]
    return total + (item?.price || alt.standard.price)
  }, 0)
}

export default {
  findBudgetAlternatives,
  findBulkBudgetAlternatives,
  calculateBundlePrice,
}
