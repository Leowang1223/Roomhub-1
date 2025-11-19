// 爬蟲系統類型定義

export interface CrawlerProduct {
  title: string
  price: number
  currency: string
  material?: string
  style?: string

  // 尺寸與重量
  width?: number
  height?: number
  depth?: number
  weight?: number

  // 圖片與分類
  images: string[]
  category: string
  tags?: string[]

  // 評價與銷售數據
  rating?: number
  reviews?: number
  sold?: number

  // 物流資訊
  shipTo?: string[]
  flatPack?: boolean
  warranty?: string

  // 外部連結
  externalUrl: string
  source: string
}

export interface CrawlerConfig {
  source: string // 平台名稱
  baseUrl: string
  maxPages?: number // 最大翻頁數
  maxProducts?: number // 最大商品數
  timeout?: number // 超時時間 (ms)
  userAgent?: string
  headers?: Record<string, string>
}

export interface CrawlerResult {
  success: boolean
  productsFound: number
  products: CrawlerProduct[]
  errors?: string[]
  timestamp: Date
}

export interface CrawlerStats {
  totalRuns: number
  successfulRuns: number
  failedRuns: number
  totalProductsCrawled: number
  lastRunAt?: Date
  lastError?: string
}
