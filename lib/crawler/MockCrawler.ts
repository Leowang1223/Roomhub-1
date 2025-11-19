// Mock 爬蟲 - 用於開發測試，產生假資料

import type { CrawlerProduct, CrawlerResult, CrawlerConfig } from '@/types/crawler'

export class MockCrawler {
  private config: CrawlerConfig

  constructor() {
    this.config = {
      source: 'mock',
      baseUrl: 'https://mock.example.com',
      maxProducts: 20,
    }
  }

  /**
   * 產生隨機商品資料
   */
  private generateMockProduct(index: number): CrawlerProduct {
    const categories = ['沙發', '床架', '餐桌', '書桌', '衣櫃', '書櫃', '茶几', '床頭櫃']
    const materials = ['實木', '金屬', '布藝', '皮革', '竹編', '玻璃', '大理石']
    const styles = ['modern', 'nordic', 'industrial', 'japanese', 'american', 'chinese']
    const colors = ['白色', '黑色', '木質色', '灰色', '米色', '藍色']

    const category = categories[index % categories.length]
    const material = materials[index % materials.length]
    const style = styles[index % styles.length]

    const basePrice = 1000 + (index * 500) + Math.random() * 3000
    const price = Math.round(basePrice / 100) * 100

    return {
      title: `${category} - ${material}材質 (型號 ${1000 + index})`,
      price,
      currency: 'TWD',
      material,
      style,
      width: 80 + Math.random() * 120,
      height: 70 + Math.random() * 100,
      depth: 40 + Math.random() * 80,
      weight: 10 + Math.random() * 40,
      images: [
        `https://images.unsplash.com/photo-${1600000000000 + index * 1000}?w=800&h=800&fit=crop`,
        `https://images.unsplash.com/photo-${1600000000000 + index * 1000 + 100}?w=800&h=800&fit=crop`,
      ],
      category,
      tags: [style, material, colors[index % colors.length]],
      rating: 3.5 + Math.random() * 1.5,
      reviews: Math.floor(Math.random() * 500),
      sold: Math.floor(Math.random() * 1000),
      shipTo: ['TW', 'US', 'JP'],
      flatPack: Math.random() > 0.5,
      warranty: Math.random() > 0.5 ? '1年保固' : '2年保固',
      externalUrl: `https://mock.example.com/product/${1000 + index}`,
      source: 'mock',
    }
  }

  /**
   * 模擬爬取過程
   */
  public async crawl(): Promise<CrawlerResult> {
    console.log('[Mock] 開始產生測試資料...')

    // 模擬延遲
    await new Promise(resolve => setTimeout(resolve, 1000))

    const products: CrawlerProduct[] = []
    const productsCount = this.config.maxProducts || 20

    for (let i = 0; i < productsCount; i++) {
      products.push(this.generateMockProduct(i))
    }

    console.log(`[Mock] 產生了 ${products.length} 個測試商品`)

    return {
      success: true,
      productsFound: products.length,
      products,
      timestamp: new Date(),
    }
  }
}
