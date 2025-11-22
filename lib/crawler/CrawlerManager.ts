// 爬蟲系統入口 - 統一管理所有爬蟲

import { IkeaCrawler } from './IkeaCrawler'
import { MockCrawler } from './MockCrawler'
import { PChomeCrawler } from './PChomeCrawler'
import { MomoCrawler } from './MomoCrawler'
import type { CrawlerResult } from '@/types/crawler'

export { BaseCrawler } from './BaseCrawler'
export { IkeaCrawler } from './IkeaCrawler'
export { MockCrawler } from './MockCrawler'
export { PChomeCrawler } from './PChomeCrawler'
export { MomoCrawler } from './MomoCrawler'

/**
 * 爬蟲管理器 - 統一管理所有爬蟲
 */
export class CrawlerManager {
  private crawlers: Map<string, any>

  constructor() {
    this.crawlers = new Map()
    this.registerCrawlers()
  }

  /**
   * 註冊所有可用的爬蟲
   */
  private registerCrawlers(): void {
    this.crawlers.set('mock', MockCrawler) // 測試用
    this.crawlers.set('ikea', IkeaCrawler) // IKEA Taiwan
    this.crawlers.set('pchome', PChomeCrawler) // PChome 24h
    this.crawlers.set('momo', MomoCrawler) // Momo 購物網
    // 未來可以在這裡添加更多爬蟲
    // this.crawlers.set('taobao', TaobaoCrawler)
    // this.crawlers.set('特力屋', TestRiteCrawler)
  }

  /**
   * 獲取可用的爬蟲列表
   */
  public getAvailableCrawlers(): string[] {
    return Array.from(this.crawlers.keys())
  }

  /**
   * 執行指定的爬蟲
   */
  public async runCrawler(source: string, category?: string): Promise<CrawlerResult> {
    const CrawlerClass = this.crawlers.get(source)

    if (!CrawlerClass) {
      throw new Error(`找不到爬蟲: ${source}`)
    }

    const crawler = new CrawlerClass()
    return await crawler.crawl(category)
  }

  /**
   * 執行所有爬蟲
   */
  public async runAllCrawlers(): Promise<Record<string, CrawlerResult>> {
    const results: Record<string, CrawlerResult> = {}

    for (const source of this.crawlers.keys()) {
      try {
        console.log(`\n執行 ${source} 爬蟲...`)
        results[source] = await this.runCrawler(source)
      } catch (error: any) {
        console.error(`${source} 爬蟲執行失敗:`, error.message)
        results[source] = {
          success: false,
          productsFound: 0,
          products: [],
          errors: [error.message],
          timestamp: new Date(),
        }
      }
    }

    return results
  }
}

/**
 * 單例模式 - 全域爬蟲管理器
 */
export const crawlerManager = new CrawlerManager()
