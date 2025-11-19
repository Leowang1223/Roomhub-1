// IKEA Taiwan 爬蟲

import { BaseCrawler } from './BaseCrawler'
import type { CrawlerProduct } from '@/types/crawler'

export class IkeaCrawler extends BaseCrawler {
  constructor() {
    super({
      source: 'ikea',
      baseUrl: 'https://www.ikea.com.tw',
      maxPages: 3,
      maxProducts: 50,
    })
  }

  /**
   * 獲取產品列表頁 URLs
   */
  protected getListPageUrls(category?: string): string[] {
    const categories = category ? [category] : [
      'living-room',
      'bedroom',
      'dining',
      'workspace',
      'storage',
    ]

    // 注意：這裡使用示範 URL，實際使用時需替換為真實 IKEA Taiwan 分類頁
    return categories.map(cat => `${this.config.baseUrl}/zh/collections/${cat}`)
  }

  /**
   * 解析產品列表頁
   */
  protected async parseProductList(html: string): Promise<string[]> {
    const $ = this.parseHTML(html)
    const productUrls: string[] = []

    // IKEA 產品連結通常在特定的選擇器中
    // 注意：以下選擇器為示範，實際需根據 IKEA 網站結構調整
    $('.product-card a, .product-item a, [data-product-link]').each((_, el) => {
      const href = $(el).attr('href')
      if (href) {
        const fullUrl = href.startsWith('http') ? href : `${this.config.baseUrl}${href}`
        if (fullUrl.includes('/products/') || fullUrl.includes('/p/')) {
          productUrls.push(fullUrl)
        }
      }
    })

    // 去重
    return [...new Set(productUrls)]
  }

  /**
   * 解析產品詳情頁
   */
  protected async parseProductDetail(url: string, html: string): Promise<CrawlerProduct> {
    const $ = this.parseHTML(html)

    // 標題
    const title = $('h1.product-title, [data-product-name], .product-name')
      .first()
      .text()
      .trim() || '未知商品'

    // 價格（示範選擇器）
    const priceText = $('.price, .product-price, [data-price]').first().text().trim()
    const { price, currency } = this.normalizePrice(priceText || 'NT$0')

    // 圖片
    const images: string[] = []
    $('.product-image img, .gallery-image img, [data-product-image]').each((_, el) => {
      const src = $(el).attr('src') || $(el).attr('data-src')
      if (src && !src.includes('placeholder')) {
        // 確保是絕對 URL
        const imgUrl = src.startsWith('http') ? src : `${this.config.baseUrl}${src}`
        images.push(imgUrl)
      }
    })

    // 尺寸（從規格表或描述中提取）
    const specsText = $('.specifications, .product-specs, .details').text()
    const dimensions = this.normalizeDimensions(specsText)

    // 材質
    let material: string | undefined
    const materialMatch = specsText.match(/材質[：:]\s*([^。\n]+)/i) ||
                         specsText.match(/material[：:]\s*([^。\n]+)/i)
    if (materialMatch) {
      material = materialMatch[1].trim()
    }

    // 分類（從 URL 或麵包屑提取）
    let category = 'furniture'
    const breadcrumbs = $('.breadcrumb a').map((_, el) => $(el).text().trim()).get()
    if (breadcrumbs.length > 0) {
      category = breadcrumbs[breadcrumbs.length - 1] || category
    }

    // 標籤
    const tags: string[] = []
    $('.product-tags span, .tags span').each((_, el) => {
      tags.push($(el).text().trim())
    })

    // 評分與評論數
    const ratingText = $('.rating, .star-rating, [data-rating]').first().text()
    const ratingMatch = ratingText.match(/([0-9.]+)/)
    const rating = ratingMatch ? parseFloat(ratingMatch[1]) : undefined

    const reviewsText = $('.reviews-count, .review-count').first().text()
    const reviewsMatch = reviewsText.match(/([0-9,]+)/)
    const reviews = reviewsMatch ? parseInt(reviewsMatch[1].replace(/,/g, '')) : undefined

    return {
      title,
      price,
      currency,
      material,
      style: 'nordic', // IKEA 預設為北歐風
      width: dimensions.width,
      height: dimensions.height,
      depth: dimensions.depth,
      images: images.slice(0, 5), // 最多 5 張圖
      category,
      tags: tags.length > 0 ? tags : undefined,
      rating,
      reviews,
      shipTo: ['TW'],
      flatPack: true, // IKEA 商品通常為 Flat Pack
      warranty: '1年保固', // IKEA 標準保固
      externalUrl: url,
      source: 'ikea',
    }
  }
}
