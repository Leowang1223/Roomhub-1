// 爬蟲基礎類別 - 提供通用爬蟲功能

import { chromium, Browser, Page } from 'playwright'
import * as cheerio from 'cheerio'
import type { CrawlerConfig, CrawlerProduct, CrawlerResult } from '@/types/crawler'

export abstract class BaseCrawler {
  protected config: CrawlerConfig
  protected browser: Browser | null = null
  protected page: Page | null = null

  constructor(config: CrawlerConfig) {
    this.config = {
      maxPages: 5,
      maxProducts: 100,
      timeout: 60000, // 增加到 60 秒
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      ...config,
    }
  }

  /**
   * 隨機延遲（避免被識別為機器人）
   */
  protected async randomDelay(min: number = 1000, max: number = 3000): Promise<void> {
    const delay = Math.floor(Math.random() * (max - min + 1)) + min
    await new Promise(resolve => setTimeout(resolve, delay))
  }

  /**
   * 初始化瀏覽器（完整反偵測設定）
   */
  protected async initBrowser(): Promise<void> {
    console.log(`[${this.config.source}] 初始化瀏覽器...`)

    this.browser = await chromium.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-blink-features=AutomationControlled', // 隱藏自動化特徵
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu',
        '--window-size=1920,1080',
        '--disable-features=IsolateOrigins,site-per-process',
        '--lang=zh-TW', // 設定語言為繁體中文
      ],
    })

    const context = await this.browser.newContext({
      userAgent: this.config.userAgent,
      viewport: { width: 1920, height: 1080 },
      locale: 'zh-TW',
      timezoneId: 'Asia/Taipei',

      // 完整的真實瀏覽器 Headers
      extraHTTPHeaders: {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Sec-Fetch-User': '?1',
        'Cache-Control': 'max-age=0',
        'DNT': '1', // Do Not Track
      },

      // 設定權限
      permissions: ['geolocation'],
      geolocation: { latitude: 25.0330, longitude: 121.5654 }, // 台北座標

      // 模擬真實設備
      deviceScaleFactor: 1,
      hasTouch: false,
      isMobile: false,
    })

    // 攔截請求以添加額外的反偵測
    await context.route('**/*', async (route) => {
      const headers = route.request().headers()

      // 添加 Referer（模擬從搜尋引擎來）
      if (!headers['referer']) {
        headers['referer'] = 'https://www.google.com/'
      }

      await route.continue({ headers })
    })

    this.page = await context.newPage()
    this.page.setDefaultTimeout(this.config.timeout!)

    // 注入反偵測腳本（隱藏 WebDriver 特徵）
    await this.page.addInitScript(() => {
      // 覆蓋 navigator.webdriver
      Object.defineProperty(navigator, 'webdriver', {
        get: () => undefined,
      })

      // 覆蓋 plugins 和 languages
      Object.defineProperty(navigator, 'plugins', {
        get: () => [1, 2, 3, 4, 5],
      })

      Object.defineProperty(navigator, 'languages', {
        get: () => ['zh-TW', 'zh', 'en'],
      })

      // 添加 Chrome 對象
      // @ts-ignore
      window.chrome = {
        runtime: {},
        loadTimes: function() {},
        csi: function() {},
        app: {},
      }

      // 覆蓋 permissions
      const originalQuery = window.navigator.permissions.query
      // @ts-ignore
      window.navigator.permissions.query = (parameters) => (
        parameters.name === 'notifications'
          ? Promise.resolve({ state: Notification.permission })
          : originalQuery(parameters)
      )
    })

    console.log(`[${this.config.source}] ✓ 瀏覽器初始化完成`)
  }

  /**
   * 關閉瀏覽器
   */
  protected async closeBrowser(): Promise<void> {
    if (this.page) {
      await this.page.close()
      this.page = null
    }
    if (this.browser) {
      await this.browser.close()
      this.browser = null
    }
  }

  /**
   * 等待頁面載入並處理 Lazy Load
   */
  protected async waitForLazyLoad(): Promise<void> {
    if (!this.page) return

    // 滾動頁面以觸發 Lazy Load
    await this.page.evaluate(async () => {
      const distance = 100
      const delay = 100
      const maxScrolls = 20

      for (let i = 0; i < maxScrolls; i++) {
        window.scrollBy(0, distance)
        await new Promise(resolve => setTimeout(resolve, delay))
      }

      // 滾回頂部
      window.scrollTo(0, 0)
    })

    // 等待圖片載入
    await this.page.waitForTimeout(1000)
  }

  /**
   * 解析 HTML 內容
   */
  protected parseHTML(html: string): cheerio.CheerioAPI {
    return cheerio.load(html)
  }

  /**
   * 清理與正規化價格
   */
  protected normalizePrice(priceStr: string): { price: number; currency: string } {
    // 移除所有空白字元
    priceStr = priceStr.trim().replace(/\s+/g, '')

    // 匹配價格與貨幣
    const match = priceStr.match(/([A-Z$¥€£₩]+)?([0-9,]+\.?[0-9]*)/i)

    if (!match) {
      return { price: 0, currency: 'TWD' }
    }

    const currencySymbol = match[1] || 'TWD'
    const priceNum = parseFloat(match[2].replace(/,/g, ''))

    // 貨幣符號對應
    const currencyMap: Record<string, string> = {
      '$': 'USD',
      'NT$': 'TWD',
      '¥': 'CNY',
      '€': 'EUR',
      '£': 'GBP',
      '₩': 'KRW',
    }

    const currency = currencyMap[currencySymbol] || currencySymbol

    return { price: priceNum, currency }
  }

  /**
   * 清理與正規化尺寸
   */
  protected normalizeDimensions(dimStr: string): {
    width?: number
    height?: number
    depth?: number
  } {
    // 匹配常見格式：
    // "寬40 x 高50 x 深30 公分"
    // "40 x 50 x 30 cm"
    // "W40 x H50 x D30"

    const result: { width?: number; height?: number; depth?: number } = {}

    const patterns = [
      /寬\s*([0-9.]+)/i,
      /w(?:idth)?\s*[:\s]*([0-9.]+)/i,
      /([0-9.]+)\s*(?:x|×)\s*([0-9.]+)\s*(?:x|×)\s*([0-9.]+)/i,
    ]

    // 嘗試匹配 W x H x D 格式
    const whd = dimStr.match(/([0-9.]+)\s*(?:x|×)\s*([0-9.]+)\s*(?:x|×)\s*([0-9.]+)/i)
    if (whd) {
      result.width = parseFloat(whd[1])
      result.height = parseFloat(whd[2])
      result.depth = parseFloat(whd[3])
      return result
    }

    // 個別匹配
    const widthMatch = dimStr.match(/寬\s*([0-9.]+)|w(?:idth)?\s*[:\s]*([0-9.]+)/i)
    if (widthMatch) {
      result.width = parseFloat(widthMatch[1] || widthMatch[2])
    }

    const heightMatch = dimStr.match(/高\s*([0-9.]+)|h(?:eight)?\s*[:\s]*([0-9.]+)/i)
    if (heightMatch) {
      result.height = parseFloat(heightMatch[1] || heightMatch[2])
    }

    const depthMatch = dimStr.match(/深\s*([0-9.]+)|d(?:epth)?\s*[:\s]*([0-9.]+)/i)
    if (depthMatch) {
      result.depth = parseFloat(depthMatch[1] || depthMatch[2])
    }

    return result
  }

  /**
   * 抽象方法：獲取產品列表頁 URLs
   */
  protected abstract getListPageUrls(category?: string): string[]

  /**
   * 抽象方法：解析產品列表頁
   */
  protected abstract parseProductList(html: string): Promise<string[]>

  /**
   * 抽象方法：解析產品詳情頁
   */
  protected abstract parseProductDetail(url: string, html: string): Promise<CrawlerProduct>

  /**
   * 公開方法：開始爬取
   */
  public async crawl(category?: string): Promise<CrawlerResult> {
    const startTime = Date.now()
    const products: CrawlerProduct[] = []
    const errors: string[] = []

    try {
      await this.initBrowser()

      const listPageUrls = this.getListPageUrls(category)
      let totalProcessed = 0

      for (const listUrl of listPageUrls) {
        if (totalProcessed >= this.config.maxProducts!) {
          break
        }

        try {
          console.log(`[${this.config.source}] 正在爬取列表頁: ${listUrl}`)
          await this.page!.goto(listUrl, { 
            waitUntil: 'domcontentloaded', // 改用更快的等待策略
            timeout: this.config.timeout 
          })
          await this.randomDelay(2000, 4000) // 隨機延遲 2-4 秒
          await this.waitForLazyLoad()

          const html = await this.page!.content()
          const productUrls = await this.parseProductList(html)

          console.log(`[${this.config.source}] 找到 ${productUrls.length} 個商品`)

          for (const productUrl of productUrls) {
            if (totalProcessed >= this.config.maxProducts!) {
              break
            }

            try {
              console.log(`[${this.config.source}] 正在解析商品: ${productUrl}`)
              await this.page!.goto(productUrl, { 
                waitUntil: 'domcontentloaded',
                timeout: this.config.timeout 
              })
              await this.randomDelay(1000, 2000)
              await this.waitForLazyLoad()

              const productHtml = await this.page!.content()
              const product = await this.parseProductDetail(productUrl, productHtml)

              products.push(product)
              totalProcessed++
            } catch (err: any) {
              const error = `商品解析失敗 (${productUrl}): ${err.message}`
              console.error(`[${this.config.source}] ${error}`)
              errors.push(error)
            }

            // 延遲以避免過度請求
            await this.randomDelay(1000, 2000)
          }
        } catch (err: any) {
          const error = `列表頁爬取失敗 (${listUrl}): ${err.message}`
          console.error(`[${this.config.source}] ${error}`)
          errors.push(error)
        }
      }

      return {
        success: products.length > 0,
        productsFound: products.length,
        products,
        errors: errors.length > 0 ? errors : undefined,
        timestamp: new Date(),
      }
    } catch (err: any) {
      console.error(`[${this.config.source}] 爬蟲執行失敗:`, err)
      return {
        success: false,
        productsFound: 0,
        products: [],
        errors: [err.message],
        timestamp: new Date(),
      }
    } finally {
      await this.closeBrowser()
      const duration = ((Date.now() - startTime) / 1000).toFixed(2)
      console.log(`[${this.config.source}] 爬蟲完成，耗時 ${duration}s，獲得 ${products.length} 個商品`)
    }
  }
}
