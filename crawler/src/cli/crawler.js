/**
 * CLI 主程式 - 爬蟲執行入口
 */
import { crawlerEngine } from '../core/index.js';
import { config } from '../config/index.js';
import * as scrapers from '../scrapers/index.js';

// 註冊所有爬蟲
crawlerEngine.registerScraper('Shopee', scrapers.scrapeShopee, config.crawler.enabled.shopee);
crawlerEngine.registerScraper('IKEA', scrapers.scrapeIkea, config.crawler.enabled.ikea);
crawlerEngine.registerScraper('ZARA', scrapers.scrapeZara, config.crawler.enabled.zara);
crawlerEngine.registerScraper('HOLA', scrapers.scrapeHola, config.crawler.enabled.hola);
crawlerEngine.registerScraper('Amazon', scrapers.scrapeAmazon, config.crawler.enabled.amazon);

/**
 * CLI 入口函數
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('使用方式: node src/cli/crawler.js <關鍵字> [每站數量]');
    console.log('範例: node src/cli/crawler.js "沙發" 5');
    process.exit(1);
  }

  const keyword = args[0];
  const limit = parseInt(args[1]) || config.crawler.defaultLimit;

  try {
    await crawlerEngine.crawl(keyword, limit);
  } catch (error) {
    console.error('❌ 執行錯誤:', error);
    process.exit(1);
  }
}

main();
