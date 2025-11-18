/**
 * 爬蟲引擎核心 - 統一管理爬蟲流程
 */
import pLimit from 'p-limit';
import { config } from '../config/index.js';
import { db } from '../database/index.js';
import { taggingService, scoringService, qualityCheckService } from '../services/index.js';

export class CrawlerEngine {
  constructor() {
    this.scrapers = [];
  }

  /**
   * 註冊爬蟲
   */
  registerScraper(name, scraperFunc, enabled = true) {
    this.scrapers.push({ name, func: scraperFunc, enabled });
  }

  /**
   * 處理商品數據
   */
  processProducts(products, source) {
    return products.map(p => {
      const tags = taggingService.generateTags(p);
      const quality = taggingService.detectQualityTag(p.rating, p.reviews, p.sold);
      const score = scoringService.scoreProduct({ ...p, source });

      return {
        ...p,
        tags,
        quality,
        score
      };
    });
  }

  /**
   * 執行爬蟲
   */
  async crawl(keyword, limitPerSite = null) {
    const limit = limitPerSite || config.crawler.defaultLimit;
    
    console.log('\n' + '='.repeat(60));
    console.log(`🚀 開始爬取：關鍵字 "${keyword}"，每站限制 ${limit} 個商品`);
    console.log('='.repeat(60) + '\n');

    db.init();

    // 併發控制
    const concurrencyLimit = pLimit(config.crawler.concurrencyLimit);
    const enabledScrapers = this.scrapers.filter(s => s.enabled);

    // 執行所有爬蟲
    const tasks = enabledScrapers.map(scraper =>
      concurrencyLimit(async () => {
        try {
          const products = await scraper.func(keyword, limit);
          return { source: scraper.name, products };
        } catch (error) {
          console.error(`❌ ${scraper.name} 爬蟲失敗:`, error.message);
          return { source: scraper.name, products: [] };
        }
      })
    );

    const results = await Promise.all(tasks);

    // 整合結果
    let allProducts = [];
    results.forEach(({ source, products }) => {
      if (products.length > 0) {
        const processed = this.processProducts(products, source);
        allProducts.push(...processed);
        db.save(processed, source);
      }
    });

    // 品質檢查
    console.log('\n' + '-'.repeat(60));
    console.log('📊 執行品質檢查...');
    const qcResult = qualityCheckService.batchCheck(allProducts);

    this.printResults(qcResult);

    console.log('\n' + '='.repeat(60));
    console.log('✅ 爬取完成！');
    console.log('='.repeat(60) + '\n');

    return {
      products: allProducts,
      qualityCheck: qcResult,
      stats: db.getStats()
    };
  }

  /**
   * 列印結果
   */
  printResults(qcResult) {
    console.log(`\n✅ 品質檢查完成:`);
    console.log(`   總計: ${qcResult.summary.total}`);
    console.log(`   有效: ${qcResult.summary.valid} ✓`);
    console.log(`   無效: ${qcResult.summary.invalid} ✗`);
    console.log(`   重複: ${qcResult.summary.duplicates} 🔄`);

    if (qcResult.invalid.length > 0) {
      console.log('\n⚠️ 無效商品問題:');
      qcResult.invalid.slice(0, 5).forEach(p => {
        console.log(`   - ${p.title?.substring(0, 30)}... (${p.source}): ${p.issues?.join(', ')}`);
      });
      if (qcResult.invalid.length > 5) {
        console.log(`   ... 還有 ${qcResult.invalid.length - 5} 個無效商品`);
      }
    }

    console.log('\n' + '-'.repeat(60));
    console.log('📈 資料庫統計:');
    const stats = db.getStats();
    console.log(`   總商品數: ${stats.total}`);
    console.log(`   有效商品: ${stats.valid}`);
    console.log(`   平均分數: ${stats.avgScore}`);
    console.log(`   平均價格: NT$ ${stats.avgPrice}`);

    console.log('\n   各來源商品數:');
    Object.entries(stats.bySources).forEach(([source, count]) => {
      console.log(`     ${source}: ${count}`);
    });

    console.log('\n   各品質等級:');
    Object.entries(stats.byQuality).forEach(([quality, count]) => {
      console.log(`     ${quality}: ${count}`);
    });

    console.log('\n' + '-'.repeat(60));
    console.log('🏆 熱門度排名 Top 10:');
    const top10 = db.query({ minScore: 0 })
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    top10.forEach((p, i) => {
      console.log(`\n${i + 1}. ${p.title?.substring(0, 40)}...`);
      console.log(`   來源: ${p.source} | 價格: NT$ ${p.price} | 分數: ${p.score}`);
      console.log(`   評分: ${p.rating || 'N/A'} ⭐ | 銷量: ${p.sold || 'N/A'}`);
      console.log(`   標籤: ${p.tags?.join(', ')}`);
    });
  }
}

// 匯出單例實例
export const crawlerEngine = new CrawlerEngine();
