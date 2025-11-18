/**
 * 主入口文件 - 匯出所有公共 API
 */

// 核心模組
export { CrawlerEngine, crawlerEngine } from './core/index.js';

// 配置模組
export { config, getConfig, setConfig } from './config/index.js';

// 資料庫模組
export { DatabaseInterface, JsonDatabase, db } from './database/index.js';

// 服務模組
export {
  TaggingService,
  taggingService,
  ScoringService,
  scoringService,
  QualityCheckService,
  qualityCheckService
} from './services/index.js';

// 工具模組
export {
  getRandomUserAgent,
  randomDelay,
  setupAntiBot,
  getFetchOptions,
  fetchHtml
} from './utils/index.js';

// 爬蟲模組
export {
  scrapeShopee,
  scrapeIkea,
  scrapeHola,
  scrapeZara,
  scrapeAmazon
} from './scrapers/index.js';
