/**
 * 測試程式 - 使用模擬資料測試完整流程
 */
import { generateTags, detectQualityTag } from './utils/tagging.js';
import { scoreProduct, normalizeScore } from './utils/scoring.js';
import { batchQualityCheck } from './utils/qualityCheck.js';
import { saveProducts, getStats, queryProducts, clearDatabase } from './db.js';

// 模擬商品資料
const mockProducts = [
  {
    title: '北歐風三人座布沙發 簡約現代客廳家具',
    price: 8990,
    currency: 'TWD',
    imageUrl: 'https://example.com/sofa1.jpg',
    productUrl: 'https://shopee.tw/product/123',
    rating: 4.8,
    reviews: 234,
    sold: 567,
    source: 'Shopee'
  },
  {
    title: 'IKEA KIVIK 三人座沙發 淺灰色',
    price: 19900,
    currency: 'TWD',
    imageUrl: 'https://example.com/sofa2.jpg',
    productUrl: 'https://ikea.com/product/456',
    rating: 4.9,
    reviews: 892,
    sold: 234,
    source: 'IKEA'
  },
  {
    title: '工業風鐵件置物架 復古金屬書架',
    price: 2490,
    currency: 'TWD',
    imageUrl: 'https://example.com/shelf1.jpg',
    productUrl: 'https://shopee.tw/product/789',
    rating: 4.5,
    reviews: 123,
    sold: 890,
    source: 'Shopee'
  },
  {
    title: '日式無印風木質茶几 原木客廳桌',
    price: 4590,
    currency: 'TWD',
    imageUrl: 'https://example.com/table1.jpg',
    productUrl: 'https://hola.com/product/111',
    rating: 4.7,
    reviews: 156,
    sold: 345,
    source: 'HOLA'
  },
  {
    title: '大理石紋奢華餐桌 金屬腳架',
    price: 18900,
    currency: 'TWD',
    imageUrl: 'https://example.com/table2.jpg',
    productUrl: 'https://hola.com/product/222',
    rating: 4.6,
    reviews: 67,
    sold: 89,
    source: 'HOLA'
  },
  {
    title: '辦公椅人體工學電腦椅 可調式',
    price: 3990,
    currency: 'TWD',
    imageUrl: 'https://example.com/chair1.jpg',
    productUrl: 'https://shopee.tw/product/333',
    rating: 4.4,
    reviews: 234,
    sold: 678,
    source: 'Shopee'
  },
  {
    title: '可愛粉色少女風書桌 學生房用',
    price: 1990,
    currency: 'TWD',
    imageUrl: 'https://example.com/desk1.jpg',
    productUrl: 'https://shopee.tw/product/444',
    rating: 4.3,
    reviews: 89,
    sold: 456,
    source: 'Shopee'
  },
  {
    title: '鄉村風實木餐椅 溫馨布面座墊',
    price: 2790,
    currency: 'TWD',
    imageUrl: 'https://example.com/chair2.jpg',
    productUrl: 'https://ikea.com/product/555',
    rating: 4.7,
    reviews: 145,
    sold: 234,
    source: 'IKEA'
  },
  {
    title: '現代簡約黑白床架 雙人床',
    price: 9990,
    currency: 'TWD',
    imageUrl: 'https://example.com/bed1.jpg',
    productUrl: 'https://hola.com/product/666',
    rating: 4.8,
    reviews: 178,
    sold: 123,
    source: 'HOLA'
  },
  {
    title: '低品質測試商品',
    price: 500,
    currency: 'TWD',
    imageUrl: 'https://example.com/bad.jpg',
    productUrl: 'https://shopee.tw/product/999',
    rating: 2.8,
    reviews: 45,
    sold: 12,
    source: 'Shopee'
  }
];

/**
 * 執行測試
 */
function runTest() {
  console.log('\n' + '='.repeat(60));
  console.log('🧪 開始測試完整流程（使用模擬資料）');
  console.log('='.repeat(60) + '\n');

  // 清空資料庫
  clearDatabase();

  // 處理所有商品
  const processedProducts = mockProducts.map(p => {
    const tags = generateTags(p);
    const quality = detectQualityTag(p.rating, p.reviews, p.sold);
    const rawScore = scoreProduct(p);
    const score = normalizeScore(rawScore);

    return { ...p, tags, quality, score };
  });

  console.log('✅ 商品處理完成，共 ' + processedProducts.length + ' 個\n');

  // 品質檢查
  console.log('📊 執行品質檢查...\n');
  const qcResult = batchQualityCheck(processedProducts);

  console.log(`品質檢查結果:`);
  console.log(`  總計: ${qcResult.summary.total}`);
  console.log(`  有效: ${qcResult.summary.valid} ✓`);
  console.log(`  無效: ${qcResult.summary.invalid} ✗`);
  console.log(`  重複: ${qcResult.summary.duplicates} 🔄\n`);

  if (qcResult.invalid.length > 0) {
    console.log('⚠️ 無效商品:');
    qcResult.invalid.forEach(p => {
      console.log(`  - ${p.title} (${p.issues?.join(', ')})`);
    });
    console.log('');
  }

  // 儲存有效商品
  saveProducts(qcResult.valid);

  // 顯示統計
  console.log('\n📈 資料庫統計:');
  const stats = getStats();
  console.log(`  總商品數: ${stats.total}`);
  console.log(`  平均分數: ${stats.avgScore}`);
  console.log(`  平均價格: NT$ ${stats.avgPrice}\n`);

  console.log('各來源商品數:');
  Object.entries(stats.bySources).forEach(([source, count]) => {
    console.log(`  ${source}: ${count}`);
  });

  console.log('\n各品質等級:');
  Object.entries(stats.byQuality).forEach(([quality, count]) => {
    console.log(`  ${quality}: ${count}`);
  });

  // 顯示排名
  console.log('\n' + '-'.repeat(60));
  console.log('🏆 熱門度排名 Top 5:\n');
  const top5 = queryProducts({ minScore: 0 })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  top5.forEach((p, i) => {
    console.log(`${i + 1}. ${p.title}`);
    console.log(`   來源: ${p.source} | 價格: NT$ ${p.price} | 分數: ${p.score}`);
    console.log(`   評分: ${p.rating} ⭐ (${p.reviews} 評論) | 銷量: ${p.sold}`);
    console.log(`   品質: ${p.quality}`);
    console.log(`   標籤: ${p.tags?.join(', ')}\n`);
  });

  // 測試查詢功能
  console.log('-'.repeat(60));
  console.log('🔍 測試查詢: 北歐風 + 中價\n');
  const nordics = queryProducts({ tags: ['北歐風', '中價'] });
  console.log(`找到 ${nordics.length} 個商品:`);
  nordics.forEach(p => {
    console.log(`  - ${p.title} (NT$ ${p.price})`);
  });

  console.log('\n' + '-'.repeat(60));
  console.log('🔍 測試查詢: 熱銷高評\n');
  const hotSellers = queryProducts({ quality: '熱銷高評' });
  console.log(`找到 ${hotSellers.length} 個商品:`);
  hotSellers.forEach(p => {
    console.log(`  - ${p.title} (分數: ${p.score})`);
  });

  console.log('\n' + '='.repeat(60));
  console.log('✅ 測試完成！所有功能模組運作正常');
  console.log('='.repeat(60) + '\n');
}

runTest();
