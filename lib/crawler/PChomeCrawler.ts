// PChome 24h 家具爬蟲
// 爬取 PChome 24h 購物網的家具商品

import { BaseCrawler } from './BaseCrawler'
import type { CrawlerProduct } from '@/types/crawler'

export class PChomeCrawler extends BaseCrawler {
  constructor() {
    super({
      source: 'pchome',
      baseUrl: 'https://24h.pchome.com.tw',
      maxPages: 5,
      maxProducts: 50,
    })
  }

  /**
   * 獲取產品列表頁 URLs
   */
  protected getListPageUrls(category?: string): string[] {
    // PChome 家具類別 URL
    const categories = [
      'DSAA', // 沙發
      'DSAB', // 茶几/桌几
      'DSAD', // 床架/床組
      'DSAE', // 衣櫃/衣架
      'DSAF', // 書桌/電腦桌
      'DSAG', // 書櫃/收納櫃
      'DSAH', // 餐桌椅組
    ]

    return categories.map(cat =>
      `${this.config.baseUrl}/region/DSAA/${cat}`
    )
  }

  /**
   * 解析產品列表頁
   */
  protected async parseProductList(html: string): Promise<string[]> {
    const $ = this.parseHTML(html)
    const productUrls: string[] = []

    // PChome 的商品連結選擇器
    $('.prod_info a[href*="/prod/"], .prod-name a, a[href*="PROD"]').each((_, el) => {
      const href = $(el).attr('href')
      if (href) {
        let fullUrl = href
        if (href.startsWith('/')) {
          fullUrl = `${this.config.baseUrl}${href}`
        } else if (!href.startsWith('http')) {
          fullUrl = `${this.config.baseUrl}/prod/${href}`
        }
        productUrls.push(fullUrl)
      }
    })

    return [...new Set(productUrls)].slice(0, 20) // 每個分類最多 20 個
  }

  /**
   * 解析產品詳情頁
   */
  protected async parseProductDetail(url: string, html: string): Promise<CrawlerProduct> {
    const $ = this.parseHTML(html)

    // 商品標題
    const title = $('#prod_name, .prod-name, h1.name').first().text().trim() || '未知商品'

    // 價格
    const priceText = $('#price_panel .price, .prod-price, #price strong').first().text().trim()
    const { price, currency } = this.normalizePrice(priceText || 'NT$0')

    // 圖片
    const images: string[] = []
    $('#prod_img img, .prod-img img, .gallery img, #picimg img').each((_, el) => {
      const src = $(el).attr('src') || $(el).attr('data-src') || $(el).attr('data-original')
      if (src && !src.includes('placeholder') && !src.includes('icon')) {
        const imgUrl = src.startsWith('//') ? `https:${src}` : src.startsWith('http') ? src : `${this.config.baseUrl}${src}`
        images.push(imgUrl)
      }
    })

    // 商品規格
    const specsText = $('#prod_intro, .prod-intro, #specification, .specification').text()

    // 尺寸
    const dimensions = this.normalizeDimensions(specsText)

    // 材質
    let material: string | undefined
    const materialPatterns = [
      /材質[：:]\s*([^。\n]+)/i,
      /material[：:]\s*([^。\n]+)/i,
      /材料[：:]\s*([^。\n]+)/i,
    ]
    for (const pattern of materialPatterns) {
      const match = specsText.match(pattern)
      if (match) {
        material = match[1].trim()
        break
      }
    }

    // 分類（從麵包屑或標題推斷）
    let category = 'furniture'
    const breadcrumbs = $('.breadcrumb a, .path a').map((_, el) => $(el).text().trim()).get()
    if (breadcrumbs.length > 0) {
      const lastCrumb = breadcrumbs[breadcrumbs.length - 1]
      if (lastCrumb) {
        category = lastCrumb
      }
    } else {
      // 從標題推斷分類
      if (title.includes('沙發')) category = '沙發'
      else if (title.includes('床') || title.includes('床架')) category = '床架'
      else if (title.includes('桌') && (title.includes('餐') || title.includes('飯'))) category = '餐桌'
      else if (title.includes('桌') && (title.includes('書') || title.includes('電腦'))) category = '書桌'
      else if (title.includes('櫃') && title.includes('衣')) category = '衣櫃'
      else if (title.includes('櫃')) category = '收納櫃'
      else if (title.includes('椅')) category = '椅子'
    }

    // 標籤
    const tags: string[] = []
    if (material) tags.push(material)

    // 從標題提取風格標籤
    const styleKeywords = ['現代', '北歐', '工業', '日式', '美式', '簡約', '復古', '古典', '鄉村']
    styleKeywords.forEach(keyword => {
      if (title.includes(keyword) || specsText.includes(keyword)) {
        tags.push(keyword)
      }
    })

    // 評分
    const ratingText = $('.rating, .star, [class*="rating"]').first().text()
    const ratingMatch = ratingText.match(/([0-9.]+)/)
    const rating = ratingMatch ? parseFloat(ratingMatch[1]) : undefined

    // 評論數
    const reviewsText = $('.review-count, [class*="review"]').first().text()
    const reviewsMatch = reviewsText.match(/([0-9,]+)/)
    const reviews = reviewsMatch ? parseInt(reviewsMatch[1].replace(/,/g, '')) : undefined

    // 風格推斷
    let style = 'modern'
    if (tags.includes('北歐') || title.includes('北歐')) style = 'nordic'
    else if (tags.includes('工業') || title.includes('工業')) style = 'industrial'
    else if (tags.includes('日式') || title.includes('日式')) style = 'japanese'
    else if (tags.includes('美式') || title.includes('美式')) style = 'american'

    return {
      title,
      price,
      currency,
      material,
      style,
      width: dimensions.width,
      height: dimensions.height,
      depth: dimensions.depth,
      images: images.slice(0, 5),
      category,
      tags: tags.length > 0 ? tags : undefined,
      rating,
      reviews,
      shipTo: ['TW'],
      externalUrl: url,
      source: 'pchome',
    }
  }
}
