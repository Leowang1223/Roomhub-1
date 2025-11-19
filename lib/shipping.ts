// 運費計算系統 (MVP - Mock 計算)

import type { Furniture } from '@/types/furniture'
import type { ShippingInfo } from '@/types/cart'

// 尺寸分類
type SizeCategory = 'small' | 'medium' | 'large' | 'oversized'

/**
 * 根據商品分類判斷尺寸類別
 */
function getSizeCategory(furniture: Furniture): SizeCategory {
  const category = furniture.category.toLowerCase()

  // 小件
  const smallItems = ['燈具', 'lamp', '抱枕', 'pillow', '裝飾', 'decoration', 'accessory']
  if (smallItems.some(item => category.includes(item))) {
    return 'small'
  }

  // 大件
  const largeItems = ['沙發', 'sofa', '床', 'bed', '衣櫃', 'wardrobe', 'bookshelf']
  if (largeItems.some(item => category.includes(item))) {
    return 'large'
  }

  // 超大件
  const oversizedItems = ['bed frame', 'sectional', 'dining set']
  if (oversizedItems.some(item => category.includes(item))) {
    return 'oversized'
  }

  // 預設中型
  return 'medium'
}

/**
 * 計算單件商品的基礎運費
 */
function getBaseShippingCost(sizeCategory: SizeCategory): number {
  const rates = {
    small: 180,      // 小件: 150-250
    medium: 400,     // 中型: 300-500
    large: 1000,     // 大型: 800-1200
    oversized: 1500, // 超大: 1200+
  }
  return rates[sizeCategory]
}

/**
 * 計算多件商品的組合折扣
 */
function calculateBulkDiscount(itemCount: number): number {
  if (itemCount >= 5) return 0.15 // 5件以上打85折
  if (itemCount >= 3) return 0.10 // 3-4件打9折
  return 0
}

/**
 * 根據地區計算運費係數
 */
function getRegionMultiplier(region: string): number {
  const normalizedRegion = region.toLowerCase()

  if (normalizedRegion.includes('台灣') || normalizedRegion.includes('taiwan')) {
    return 1.0 // 台灣本島基準
  }

  if (normalizedRegion.includes('美國') || normalizedRegion.includes('usa') || normalizedRegion.includes('us')) {
    return 2.5 // 美國運費較貴
  }

  // 其他地區暫不支援
  return 0
}

/**
 * 計算運費
 * @param items - 購物車商品列表
 * @param region - 配送地區
 * @returns 運費資訊
 */
export function calculateShipping(
  items: Furniture[],
  region: string = '台灣'
): ShippingInfo {
  const regionMultiplier = getRegionMultiplier(region)

  // 不支援的地區
  if (regionMultiplier === 0) {
    throw new Error('此地區暫不支援配送')
  }

  // 計算每件商品的運費
  let totalCost = 0
  let hasOversized = false

  items.forEach(item => {
    const sizeCategory = getSizeCategory(item)
    const baseCost = getBaseShippingCost(sizeCategory)
    totalCost += baseCost

    if (sizeCategory === 'oversized') {
      hasOversized = true
    }
  })

  // 套用多件折扣
  const discount = calculateBulkDiscount(items.length)
  totalCost *= (1 - discount)

  // 套用地區係數
  totalCost *= regionMultiplier

  // 決定運送方式
  let method: ShippingInfo['method'] = 'standard'
  let estimatedDays = 3

  if (hasOversized) {
    method = 'freight'
    estimatedDays = 7
  } else if (totalCost > 800) {
    method = 'express'
    estimatedDays = 2
  }

  return {
    cost: Math.round(totalCost),
    method,
    estimatedDays,
    region,
  }
}

/**
 * 檢查是否符合免運條件
 * @param subtotal - 商品小計
 * @returns 是否免運
 */
export function isFreeShipping(subtotal: number): boolean {
  return subtotal >= 5000 // 滿 5000 免運
}

/**
 * 計算最終運費 (考慮免運條件)
 */
export function getFinalShippingCost(
  items: Furniture[],
  region: string = '台灣'
): number {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0)

  if (isFreeShipping(subtotal)) {
    return 0
  }

  const shippingInfo = calculateShipping(items, region)
  return shippingInfo.cost
}

export default {
  calculateShipping,
  isFreeShipping,
  getFinalShippingCost,
}
