// Momo 購物網家具爬蟲
// 爬取 Momo 購物網的家具商品

import { BaseCrawler } from './BaseCrawler'
import type { CrawlerProduct } from '@/types/crawler'

export class MomoCrawler extends BaseCrawler {
  constructor() {
    super({
      source: 'momo',
      baseUrl: 'https://www.momoshop.com.tw',
      maxPages: 5,
      maxProducts: 50,
    })
  }

  /**
   * 獲取產品列表頁 URLs
   */
  protected getListPageUrls(category?: string): string[] {
    // Momo 家具類別 URL
    const categories = [
      { name: '沙發', code: '1101200001' },
      { name: '茶几', code: '1101200002' },
      { name: '餐桌椅', code: '1101300001' },
      { name: '書桌', code: '1101400001' },
      { name: '床架', code: '1101500001' },
      { name: '衣櫃', code: '1101600001' },
      { name: '收納櫃', code: '1101700001' },
    ]

    return categories.map(cat =>
      `${this.config.baseUrl}/category/LgrpCategory.jsp?l_code=${cat.code}`
    )
  }

  /**
   * 解析產品列表頁
   */
  protected async parseProductList(html: string): Promise<string[]> {
    const $ = this.parseHTML(html)
    const productUrls: string[] = []

    // Momo 的商品連結選擇器
    $('.productCard a[href*="goods.momo"], .prdListArea a[href*="goods"], a.goodsUrl').each((_, el) => {
      const href = $(el).attr('href')
      if (href && href.includes('goods')) {
        let fullUrl = href
        if (href.startsWith('/')) {
          fullUrl = `${this.config.baseUrl}${href}`
        } else if (!href.startsWith('http')) {
          fullUrl = `${this.config.baseUrl}/${href}`
        }
        productUrls.push(fullUrl)
      }
    })

    return [...new Set(productUrls)].slice(0, 20)
  }

  /**
   * 解析產品詳情頁
   */
  protected async parseProductDetail(url: string, html: string): Promise<CrawlerProduct> {
    const $ = this.parseHTML(html)

    // 商品標題
    const title = $('h1.prdName, .prodTitle h1, .prd_name').first().text().trim() || '未知商品'

    // 價格
    const priceText = $('.prdPrice, .price, .prodPrice strong, .sale-price').first().text().trim()
    const { price, currency } = this.normalizePrice(priceText || 'NT$0')

    // 圖片
    const images: string[] = []
    $('.imgMain img, .prodGoodsImgS img, .mainPic img, .prdImg img').each((_, el) => {
      const src = $(el).attr('src') || $(el).attr('data-src') || $(el).attr('data-original')
      if (src && !src.includes('placeholder') && !src.includes('loading')) {
        const imgUrl = src.startsWith('//') ? `https:${src}` : src.startsWith('http') ? src : `${this.config.baseUrl}${src}`
        // 替換小圖為大圖
        const largeImgUrl = imgUrl.replace(/\/s\//, '/l/').replace(/_s\./, '_l.')
        images.push(largeImgUrl)
      }
    })

    // 商品規格
    const specsText = $('.specArea, .prdSpec, .prodInfo, #specification').text()

    // 尺寸
    const dimensions = this.normalizeDimensions(specsText)

    // 材質
    let material: string | undefined
    const materialPatterns = [
      /材質[：:]\s*([^。\n]+)/i,
      /material[：:]\s*([^。\n]+)/i,
      /主要材質[：:]\s*([^。\n]+)/i,
    ]
    for (const pattern of materialPatterns) {
      const match = specsText.match(pattern)
      if (match) {
        material = match[1].trim()
        break
      }
    }

    // 分類
    let category = 'furniture'
    const breadcrumbs = $('.breadcrumb li, .breadArea li').map((_, el) => $(el).text().trim()).get()
    if (breadcrumbs.length > 0) {
      const lastCrumb = breadcrumbs[breadcrumbs.length - 1]
      if (lastCrumb) {
        category = lastCrumb.replace(/›/g, '').trim()
      }
    } else {
      // 從標題推斷分類
      if (title.includes('沙發')) category = '沙發'
      else if (title.includes('床') || title.includes('床架')) category = '床架'
      else if (title.includes('餐桌') || title.includes('飯桌')) category = '餐桌'
      else if (title.includes('書桌') || title.includes('電腦桌')) category = '書桌'
      else if (title.includes('衣櫃')) category = '衣櫃'
      else if (title.includes('書櫃') || title.includes('收納')) category = '書櫃'
      else if (title.includes('茶几') || title.includes('邊桌')) category = '茶几'
    }

    // 標籤
    const tags: string[] = []
    if (material) tags.push(material)

    // 從標題和描述提取風格標籤
    const styleKeywords = ['現代', '北歐', '工業', '日式', '美式', '簡約', '復古', '古典', '鄉村', '輕奢']
    const colorKeywords = ['白色', '黑色', '原木色', '胡桃色', '灰色', '米白', '咖啡色']

    styleKeywords.forEach(keyword => {
      if (title.includes(keyword) || specsText.includes(keyword)) {
        tags.push(keyword)
      }
    })

    colorKeywords.forEach(keyword => {
      if (title.includes(keyword)) {
        tags.push(keyword)
      }
    })

    // 評分
    const ratingText = $('.rating-num, .star-num, [class*="rating"]').first().text()
    const ratingMatch = ratingText.match(/([0-9.]+)/)
    const rating = ratingMatch ? parseFloat(ratingMatch[1]) : undefined

    // 評論數
    const reviewsText = $('.reviewCount, .review-count, [class*="review"]').first().text()
    const reviewsMatch = reviewsText.match(/([0-9,]+)/)
    const reviews = reviewsMatch ? parseInt(reviewsMatch[1].replace(/,/g, '')) : undefined

    // 風格推斷
    let style = 'modern'
    if (tags.includes('北歐')) style = 'nordic'
    else if (tags.includes('工業')) style = 'industrial'
    else if (tags.includes('日式')) style = 'japanese'
    else if (tags.includes('美式') || tags.includes('鄉村')) style = 'american'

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
      source: 'momo',
    }
  }
}
