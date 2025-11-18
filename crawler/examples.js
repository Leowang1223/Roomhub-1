/**
 * 使用範例 - 展示各種功能
 */

// ============================================================
// 基本使用
// ============================================================

// 1. 執行爬蟲（命令列）
// node index.js "沙發" 5
// node index.js "書桌" 10

// ============================================================
// 查詢功能
// ============================================================

// 2. 查看統計資料
// node query.js --stats

// 3. 按標籤查詢
// node query.js --tags 北歐風
// node query.js --tags 北歐風,中價
// node query.js --tags 工業風,高評價

// 4. 按品質查詢
// node query.js --quality 熱銷高評
// node query.js --quality 高評價

// 5. 按來源查詢
// node query.js --source Shopee
// node query.js --source IKEA

// 6. 組合查詢
// node query.js --tags 北歐風 --minScore 80
// node query.js --tags 中價 --quality 熱銷高評
// node query.js --source IKEA --maxPrice 10000

// ============================================================
// 程式化使用
// ============================================================

// 7. 自訂爬蟲腳本
/*
import { scrapeShopee } from './scrapers/shopee.js';
import { generateTags } from './utils/tagging.js';
import { scoreProduct } from './utils/scoring.js';

const products = await scrapeShopee('椅子', 20);
const processed = products.map(p => ({
  ...p,
  tags: generateTags(p),
  score: scoreProduct(p)
}));

console.log(processed);
*/

// ============================================================
// 資料庫操作
// ============================================================

// 8. 查詢資料庫
/*
import { queryProducts, getStats } from './db.js';

// 查詢北歐風商品
const nordics = queryProducts({ tags: ['北歐風'] });
console.log(nordics);

// 查詢高分商品
const topRated = queryProducts({ minScore: 85 });
console.log(topRated);

// 取得統計
const stats = getStats();
console.log(stats);
*/

// ============================================================
// 測試功能
// ============================================================

// 9. 執行測試（使用模擬資料）
// node test.js

// ============================================================
// 進階用法
// ============================================================

// 10. 只使用標籤功能
/*
import { detectStyleTags, detectPriceTag, detectQualityTag } from './utils/tagging.js';

const product = {
  title: '北歐風木質書桌',
  price: 3990,
  rating: 4.6,
  reviews: 120,
  sold: 340
};

const styleTags = detectStyleTags(product.title);
const priceTag = detectPriceTag(product.price);
const qualityTag = detectQualityTag(product.rating, product.reviews, product.sold);

console.log({ styleTags, priceTag, qualityTag });
*/

// 11. 只使用評分功能
/*
import { scoreProduct, normalizeScore } from './utils/scoring.js';

const product = {
  rating: 4.8,
  reviews: 234,
  sold: 567,
  price: 8990,
  source: 'IKEA'
};

const rawScore = scoreProduct(product);
const score = normalizeScore(rawScore);

console.log({ rawScore, score });
*/

// 12. 只使用品質檢查
/*
import { checkQuality, batchQualityCheck } from './utils/qualityCheck.js';

const products = [...]; // 商品陣列
const result = batchQualityCheck(products);

console.log(result.summary);
console.log('有效:', result.valid.length);
console.log('無效:', result.invalid.length);
*/

console.log('📖 使用範例說明');
console.log('\n請參考此檔案中的註解，了解各種使用方式。');
console.log('\n快速開始:');
console.log('  1. node test.js          - 執行測試');
console.log('  2. node index.js "沙發" 5 - 爬取商品');
console.log('  3. node query.js --stats  - 查看統計');
console.log('  4. node query.js --tags 北歐風 - 查詢商品\n');
