// AI 設計師相關型別定義

export interface AIDesignRequest {
  roomPhoto: File | string // File object 或 base64 string
  style: string
  colorPreferences: string[]
  budgetRange: {
    min: number
    max: number
  }
  dimensions: {
    width: number  // cm
    height: number // cm
    depth: number  // cm
  }
  spaceUsage: string // "客廳", "臥室", "書房" 等
}

export interface AIDesignResult {
  id: string
  designImages: DesignImage[]
  furnitureItems: FurnitureItem[]
  totalCost: {
    budget: number    // -10%
    standard: number  // 標準
    premium: number   // +15%
  }
}

export interface DesignImage {
  url: string
  resolution: {
    width: number
    height: number
  }
  variant: 'budget' | 'standard' | 'premium'
}

export interface FurnitureItem {
  id: string
  position: {
    x: number // 百分比 0-100
    y: number // 百分比 0-100
  }
  furniture: {
    id: string
    name: string
    price: number
    imageUrl: string
    category: string
  }
  budgetAlternatives: {
    budget: BudgetAlternative    // -10%
    standard: BudgetAlternative  // 原價
    premium: BudgetAlternative   // +15%
  }
}

export interface BudgetAlternative {
  id: string
  name: string
  price: number
  currency?: string
  imageUrl: string
  sourceName?: string
  description?: string
  matchScore?: number // 相似度分數 0-100
}

export interface NanoBananaRequest {
  prompt: string
  image?: string // base64
  numImages?: number
  resolution?: {
    width: number
    height: number
  }
}

export interface NanoBananaResponse {
  images: string[] // URLs 或 base64
  metadata?: {
    processingTime: number
    model: string
  }
}
