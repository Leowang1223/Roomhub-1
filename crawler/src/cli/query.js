/**
 * CLI 查詢程式 - 查詢資料庫
 */
import { db } from '../database/index.js';

function search() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('使用方式:');
    console.log('  node src/cli/query.js --tags 北歐風,中價 --minScore 60');
    console.log('  node src/cli/query.js --quality 熱銷高評');
    console.log('  node src/cli/query.js --source Shopee --maxPrice 5000');
    console.log('  node src/cli/query.js --stats  (顯示統計)');
    process.exit(1);
  }

  // 顯示統計
  if (args.includes('--stats')) {
    const stats = db.getStats();
    console.log('\n📊 資料庫統計:\n');
    console.log(`總商品數: ${stats.total}`);
    console.log(`有效商品: ${stats.valid}`);
    console.log(`無效商品: ${stats.invalid}`);
    console.log(`平均分數: ${stats.avgScore}`);
    console.log(`平均價格: NT$ ${stats.avgPrice}\n`);

    console.log('各來源商品數:');
    Object.entries(stats.bySources).forEach(([source, count]) => {
      console.log(`  ${source}: ${count}`);
    });

    console.log('\n各品質等級:');
    Object.entries(stats.byQuality).forEach(([quality, count]) => {
      console.log(`  ${quality}: ${count}`);
    });
    return;
  }

  // 解析查詢參數
  const filters = {};

  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].replace('--', '');
    const value = args[i + 1];

    if (key === 'tags') {
      filters.tags = value.split(',');
    } else if (key === 'minScore') {
      filters.minScore = parseFloat(value);
    } else if (key === 'maxPrice') {
      filters.maxPrice = parseFloat(value);
    } else if (key === 'source') {
      filters.source = value;
    } else if (key === 'quality') {
      filters.quality = value;
    }
  }

  // 執行查詢
  const results = db.query(filters);

  console.log(`\n🔍 查詢結果: 找到 ${results.length} 個商品\n`);
  console.log('篩選條件:', JSON.stringify(filters, null, 2), '\n');

  // 顯示結果（前 20 個）
  results.slice(0, 20).forEach((p, i) => {
    console.log(`${i + 1}. ${p.title?.substring(0, 50)}...`);
    console.log(`   來源: ${p.source} | 價格: NT$ ${p.price} | 分數: ${p.score} | 品質: ${p.quality}`);
    console.log(`   標籤: ${p.tags?.join(', ')}`);
    console.log(`   連結: ${p.productUrl}\n`);
  });

  if (results.length > 20) {
    console.log(`... 還有 ${results.length - 20} 個結果（存於資料庫）\n`);
  }
}

search();
