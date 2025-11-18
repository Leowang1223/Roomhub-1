/**
 * 資料庫模組 - 使用 JSON 檔案儲存
 */
import fs from 'fs';
import path from 'path';

const DB_FILE = 'products.json';

/**
 * 初始化資料庫
 */
export function initDatabase() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ products: [] }, null, 2));
    console.log('✅ 資料庫已初始化');
  }
}

/**
 * 讀取所有商品
 * @returns {array} - 商品陣列
 */
export function getAllProducts() {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    const db = JSON.parse(data);
    return db.products || [];
  } catch (error) {
    console.error('❌ 讀取資料庫失敗:', error.message);
    return [];
  }
}

/**
 * 儲存商品（去重與更新）
 * @param {array} products - 商品陣列
 * @param {string} source - 來源網站
 */
export function saveProducts(products, source = '') {
  initDatabase();

  const existing = getAllProducts();
  const newProducts = [];
  let updateCount = 0;
  let insertCount = 0;

  products.forEach(product => {
    const p = { ...product, source, updatedAt: new Date().toISOString() };

    // 檢查是否已存在（以 productUrl 為唯一鍵）
    const existingIndex = existing.findIndex(e => e.productUrl === p.productUrl);

    if (existingIndex >= 0) {
      // 更新現有商品
      existing[existingIndex] = { ...existing[existingIndex], ...p };
      updateCount++;
    } else {
      // 新增商品
      existing.push(p);
      insertCount++;
    }
  });

  // 寫回檔案
  fs.writeFileSync(DB_FILE, JSON.stringify({ products: existing }, null, 2));

  console.log(`💾 已儲存: ${insertCount} 新增, ${updateCount} 更新 (來源: ${source || '未指定'})`);

  return { insertCount, updateCount };
}

/**
 * 查詢商品
 * @param {object} filters - 篩選條件 { tags, minScore, maxPrice, source, quality }
 * @returns {array} - 符合條件的商品
 */
export function queryProducts(filters = {}) {
  const products = getAllProducts();
  let results = products;

  // 標籤篩選
  if (filters.tags && filters.tags.length > 0) {
    results = results.filter(p => {
      return filters.tags.every(tag => p.tags && p.tags.includes(tag));
    });
  }

  // 分數篩選
  if (filters.minScore !== undefined) {
    results = results.filter(p => p.score >= filters.minScore);
  }

  // 價格篩選
  if (filters.maxPrice !== undefined) {
    results = results.filter(p => p.price <= filters.maxPrice);
  }

  // 來源篩選
  if (filters.source) {
    results = results.filter(p => p.source === filters.source);
  }

  // 品質篩選
  if (filters.quality) {
    results = results.filter(p => p.quality === filters.quality);
  }

  // 排除無效商品
  if (!filters.includeInvalid) {
    results = results.filter(p => !p.invalid);
  }

  return results;
}

/**
 * 取得統計資料
 * @returns {object} - 統計資訊
 */
export function getStats() {
  const products = getAllProducts();

  const stats = {
    total: products.length,
    valid: products.filter(p => !p.invalid).length,
    invalid: products.filter(p => p.invalid).length,
    bySources: {},
    byQuality: {},
    avgScore: 0,
    avgPrice: 0
  };

  products.forEach(p => {
    // 來源統計
    stats.bySources[p.source] = (stats.bySources[p.source] || 0) + 1;

    // 品質統計
    if (p.quality) {
      stats.byQuality[p.quality] = (stats.byQuality[p.quality] || 0) + 1;
    }

    // 累計分數與價格
    stats.avgScore += p.score || 0;
    stats.avgPrice += p.price || 0;
  });

  if (products.length > 0) {
    stats.avgScore = Math.round((stats.avgScore / products.length) * 10) / 10;
    stats.avgPrice = Math.round(stats.avgPrice / products.length);
  }

  return stats;
}

/**
 * 清空資料庫
 */
export function clearDatabase() {
  fs.writeFileSync(DB_FILE, JSON.stringify({ products: [] }, null, 2));
  console.log('🗑️ 資料庫已清空');
}
