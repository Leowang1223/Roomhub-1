/**
 * 多網站電商爬蟲系統 - 主控程式
 */
import pLimit from 'p-limit';
import { scrapeShopee } from './scrapers/shopee.js';
import { scrapeIkea } from './scrapers/ikea.js';
import { scrapeZara } from './scrapers/zara.js';
import { scrapeHola } from './scrapers/hola.js';
import { scrapeAmazon } from './scrapers/amazon.js';
import { generateTags, detectQualityTag } from './utils/tagging.js';
import { scoreProduct, normalizeScore } from './utils/scoring.js';
import { batchQualityCheck } from './utils/qualityCheck.js';
import { saveProducts, getStats, initDatabase, queryProducts } from './db.js';

// 爬蟲配置
const SCRAPERS = [
  { name: 'Shopee', func: scrapeShopee, enabled: true },
  { name: 'IKEA', func: scrapeIkea, enabled: true },
  { name: 'ZARA', func: scrapeZara, enabled: false }, // ZARA 主要賣服飾
  { name: 'HOLA', func: scrapeHola, enabled: true },
  { name: 'Amazon', func: scrapeAmazon, enabled: false } // Amazon 需要更強反爬
];

/**
 * 處理單一爬蟲的結果
 * @param {array} products - 原始商品陣列
 * @param {string} source - 來源名稱
 * @returns {array} - 處理後的商品陣列
 */
function processProducts(products, source) {
  return products.map(p => {
    // 生成標籤
    const tags = generateTags(p);

    // 計算品質標籤
    const quality = detectQualityTag(p.rating, p.reviews, p.sold);

    // 計算分數
    const rawScore = scoreProduct({ ...p, source });
    const score = normalizeScore(rawScore);

    return {
      ...p,
      tags,
      quality,
      score
    };
  });
}

/**
 * 主要爬蟲流程
 * @param {string} keyword - 搜尋關鍵字
 * @param {number} limitPerSite - 每個網站限制數量
 */
async function crawl(keyword, limitPerSite = 10) {
  console.log('\n' + '='.repeat(60));
  console.log(`🚀 開始爬取：關鍵字 "${keyword}"，每站限制 ${limitPerSite} 個商品`);
  console.log('='.repeat(60) + '\n');

  initDatabase();

  // 併發控制（最多 3 個同時執行）
  const limit = pLimit(3);
  const enabledScrapers = SCRAPERS.filter(s => s.enabled);

  // 執行所有爬蟲
  const tasks = enabledScrapers.map(scraper =>
    limit(async () => {
      try {
        const products = await scraper.func(keyword, limitPerSite);
        return { source: scraper.name, products };
      } catch (error) {
        console.error(`❌ ${scraper.name} 爬蟲失敗:`, error.message);
        return { source: scraper.name, products: [] };
      }
    })
  );

  const results = await Promise.all(tasks);

  // 整合所有結果
  let allProducts = [];
  results.forEach(({ source, products }) => {
    if (products.length > 0) {
      const processed = processProducts(products, source);
      allProducts.push(...processed);
      saveProducts(processed, source);
    }
  });

  // 品質檢查
  console.log('\n' + '-'.repeat(60));
  console.log('📊 執行品質檢查...');
  const qcResult = batchQualityCheck(allProducts);

  console.log(`\n✅ 品質檢查完成:`);
  console.log(`   總計: ${qcResult.summary.total}`);
  console.log(`   有效: ${qcResult.summary.valid} ✓`);
  console.log(`   無效: ${qcResult.summary.invalid} ✗`);
  console.log(`   重複: ${qcResult.summary.duplicates} 🔄`);

  // 顯示無效商品的問題
  if (qcResult.invalid.length > 0) {
    console.log('\n⚠️ 無效商品問題:');
    qcResult.invalid.slice(0, 5).forEach(p => {
      console.log(`   - ${p.title?.substring(0, 30)}... (${p.source}): ${p.issues?.join(', ')}`);
    });
    if (qcResult.invalid.length > 5) {
      console.log(`   ... 還有 ${qcResult.invalid.length - 5} 個無效商品`);
    }
  }

  // 顯示統計資料
  console.log('\n' + '-'.repeat(60));
  console.log('📈 資料庫統計:');
  const stats = getStats();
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

  // 顯示前 10 名商品
  console.log('\n' + '-'.repeat(60));
  console.log('🏆 熱門度排名 Top 10:');
  const top10 = queryProducts({ minScore: 0 })
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  top10.forEach((p, i) => {
    console.log(`\n${i + 1}. ${p.title?.substring(0, 40)}...`);
    console.log(`   來源: ${p.source} | 價格: NT$ ${p.price} | 分數: ${p.score}`);
    console.log(`   評分: ${p.rating || 'N/A'} ⭐ | 銷量: ${p.sold || 'N/A'}`);
    console.log(`   標籤: ${p.tags?.join(', ')}`);
  });

  console.log('\n' + '='.repeat(60));
  console.log('✅ 爬取完成！');
  console.log('='.repeat(60) + '\n');
}

/**
 * CLI 入口
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('使用方式: node index.js <關鍵字> [每站數量]');
    console.log('範例: node index.js "沙發" 5');
    process.exit(1);
  }

  const keyword = args[0];
  const limit = parseInt(args[1]) || 10;

  try {
    await crawl(keyword, limit);
  } catch (error) {
    console.error('❌ 執行錯誤:', error);
    process.exit(1);
  }
}

// 執行主程式
main();
