// AI 評分引擎 - 自動計算商品評分

export interface ProductScoringInput {
  // 基本資訊
  price: number
  material?: string
  style?: string

  // 尺寸與重量
  width?: number
  height?: number
  depth?: number
  weight?: number

  // 評價數據
  rating?: number
  reviews?: number
  sold?: number

  // 物流資訊
  flatPack?: boolean

  // 房間資訊（用於尺寸匹配）
  roomWidth?: number
  roomHeight?: number
  roomDepth?: number
}

export interface ProductScores {
  popularityScore: number // 0-100
  durabilityRisk: number // 0-100 (越低越好)
  shippingRisk: number // 0-100 (越低越好)
  sizeMatchScore: number // 0-100
  overallScore: number // 綜合評分 0-100
}

/**
 * 計算熱門度分數
 * 基於評分、評論數、銷售數量
 */
export function calculatePopularityScore(input: ProductScoringInput): number {
  const { rating = 0, reviews = 0, sold = 0 } = input

  // 評分貢獻 (0-5 -> 0-40)
  const ratingScore = (rating / 5) * 40

  // 評論數貢獻 (0-500 -> 0-30)
  const reviewScore = Math.min((reviews / 500) * 30, 30)

  // 銷售數貢獻 (0-1000 -> 0-30)
  const soldScore = Math.min((sold / 1000) * 30, 30)

  const total = ratingScore + reviewScore + soldScore

  // 正規化到 0-100
  return Math.round(Math.min(total, 100))
}

/**
 * 計算耐用風險
 * 基於材質、價格、評分
 * 風險越低越好
 */
export function calculateDurabilityRisk(input: ProductScoringInput): number {
  const { material, price, rating = 0 } = input

  let risk = 50 // 基礎風險

  // 材質風險評估
  const durableMaterials = ['實木', 'wood', 'metal', '金屬', 'steel', '鋼鐵', '大理石', 'marble']
  const fragileMaterials = ['玻璃', 'glass', '塑膠', 'plastic', '竹編', 'bamboo']

  if (material) {
    const lowerMaterial = material.toLowerCase()
    if (durableMaterials.some(m => lowerMaterial.includes(m))) {
      risk -= 15 // 耐用材質降低風險
    }
    if (fragileMaterials.some(m => lowerMaterial.includes(m))) {
      risk += 15 // 易損材質增加風險
    }
  }

  // 價格風險評估（太便宜可能品質不佳）
  if (price < 1000) {
    risk += 20
  } else if (price < 3000) {
    risk += 10
  } else if (price > 10000) {
    risk -= 10 // 高價商品通常品質較好
  }

  // 評分調整
  if (rating >= 4.5) {
    risk -= 15
  } else if (rating >= 4.0) {
    risk -= 5
  } else if (rating < 3.0) {
    risk += 15
  }

  // 限制在 0-100 範圍內
  return Math.round(Math.max(0, Math.min(100, risk)))
}

/**
 * 計算運輸風險
 * 基於尺寸、重量、是否 Flat Pack
 */
export function calculateShippingRisk(input: ProductScoringInput): number {
  const { width, height, depth, weight, flatPack } = input

  let risk = 50 // 基礎風險

  // 計算體積 (立方公分)
  const volume = (width || 0) * (height || 0) * (depth || 0)

  // 體積風險
  if (volume > 500000) { // 超過 0.5 立方米
    risk += 25
  } else if (volume > 200000) { // 0.2-0.5 立方米
    risk += 15
  } else if (volume > 100000) { // 0.1-0.2 立方米
    risk += 5
  } else if (volume < 50000) { // 小於 0.05 立方米
    risk -= 10
  }

  // 重量風險
  if (weight) {
    if (weight > 50) {
      risk += 20
    } else if (weight > 30) {
      risk += 10
    } else if (weight < 10) {
      risk -= 10
    }
  }

  // Flat Pack 大幅降低運輸風險
  if (flatPack) {
    risk -= 25
  }

  // 限制在 0-100 範圍內
  return Math.round(Math.max(0, Math.min(100, risk)))
}

/**
 * 計算尺寸匹配分數
 * 根據家具尺寸與房間尺寸的適配度
 */
export function calculateSizeMatchScore(input: ProductScoringInput): number {
  const { width, height, depth, roomWidth, roomHeight, roomDepth } = input

  // 如果沒有房間或家具尺寸，返回中性分數
  if (!roomWidth || !roomHeight || !width || !height) {
    return 50
  }

  let score = 100

  // 檢查寬度適配性（家具寬度應小於房間寬度的 60%）
  if (width && roomWidth) {
    const widthRatio = width / roomWidth
    if (widthRatio > 0.6) {
      score -= 30 // 太大
    } else if (widthRatio > 0.5) {
      score -= 15
    } else if (widthRatio < 0.2) {
      score -= 20 // 太小
    }
  }

  // 檢查高度適配性（家具高度應小於房間高度的 80%）
  if (height && roomHeight) {
    const heightRatio = height / roomHeight
    if (heightRatio > 0.8) {
      score -= 25
    } else if (heightRatio > 0.7) {
      score -= 10
    }
  }

  // 檢查深度適配性（如果提供）
  if (depth && roomDepth) {
    const depthRatio = depth / roomDepth
    if (depthRatio > 0.5) {
      score -= 20
    } else if (depthRatio > 0.4) {
      score -= 10
    }
  }

  return Math.round(Math.max(0, Math.min(100, score)))
}

/**
 * 計算綜合評分
 * 加權平均所有評分指標
 */
export function calculateOverallScore(scores: {
  popularityScore: number
  durabilityRisk: number
  shippingRisk: number
  sizeMatchScore: number
}): number {
  const { popularityScore, durabilityRisk, shippingRisk, sizeMatchScore } = scores

  // 權重配置
  const weights = {
    popularity: 0.3, // 熱門度 30%
    durability: 0.25, // 耐用性 25%
    shipping: 0.2, // 運輸便利性 20%
    sizeMatch: 0.25, // 尺寸適配 25%
  }

  // 風險需要反轉（風險低 = 分數高）
  const durabilityScore = 100 - durabilityRisk
  const shippingScore = 100 - shippingRisk

  const overall =
    popularityScore * weights.popularity +
    durabilityScore * weights.durability +
    shippingScore * weights.shipping +
    sizeMatchScore * weights.sizeMatch

  return Math.round(overall)
}

/**
 * 完整評分函數 - 一次計算所有評分
 */
export function scoreProduct(input: ProductScoringInput): ProductScores {
  const popularityScore = calculatePopularityScore(input)
  const durabilityRisk = calculateDurabilityRisk(input)
  const shippingRisk = calculateShippingRisk(input)
  const sizeMatchScore = calculateSizeMatchScore(input)

  const overallScore = calculateOverallScore({
    popularityScore,
    durabilityRisk,
    shippingRisk,
    sizeMatchScore,
  })

  return {
    popularityScore,
    durabilityRisk,
    shippingRisk,
    sizeMatchScore,
    overallScore,
  }
}

/**
 * 批量評分 - 對多個商品進行評分並排序
 */
export function scoreProducts(
  products: ProductScoringInput[],
  roomDimensions?: { width: number; height: number; depth: number }
): (ProductScoringInput & ProductScores)[] {
  return products
    .map(product => ({
      ...product,
      roomWidth: roomDimensions?.width,
      roomHeight: roomDimensions?.height,
      roomDepth: roomDimensions?.depth,
    }))
    .map(product => ({
      ...product,
      ...scoreProduct(product),
    }))
    .sort((a, b) => b.overallScore - a.overallScore)
}
