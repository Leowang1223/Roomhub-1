/**
 * JSON 資料庫實作
 */
import fs from 'fs';
import path from 'path';
import { DatabaseInterface } from './interface.js';
import { config } from '../config/index.js';

export class JsonDatabase extends DatabaseInterface {
  constructor(filename = null) {
    super();
    this.filename = filename || config.database.filename;
  }

  /**
   * 初始化資料庫
   */
  init() {
    if (!fs.existsSync(this.filename)) {
      fs.writeFileSync(this.filename, JSON.stringify({ products: [] }, null, 2));
      console.log('✅ 資料庫已初始化');
    }
  }

  /**
   * 讀取所有商品
   */
  getAll() {
    try {
      const data = fs.readFileSync(this.filename, 'utf-8');
      const db = JSON.parse(data);
      return db.products || [];
    } catch (error) {
      console.error('❌ 讀取資料庫失敗:', error.message);
      return [];
    }
  }

  /**
   * 儲存商品
   */
  save(products, source = '') {
    this.init();

    const existing = this.getAll();
    let updateCount = 0;
    let insertCount = 0;

    products.forEach(product => {
      const p = { ...product, source, updatedAt: new Date().toISOString() };
      const existingIndex = existing.findIndex(e => e.productUrl === p.productUrl);

      if (existingIndex >= 0) {
        existing[existingIndex] = { ...existing[existingIndex], ...p };
        updateCount++;
      } else {
        existing.push(p);
        insertCount++;
      }
    });

    fs.writeFileSync(this.filename, JSON.stringify({ products: existing }, null, 2));
    console.log(`💾 已儲存: ${insertCount} 新增, ${updateCount} 更新 (來源: ${source || '未指定'})`);

    return { insertCount, updateCount };
  }

  /**
   * 查詢商品
   */
  query(filters = {}) {
    const products = this.getAll();
    let results = products;

    // 按來源篩選
    if (filters.source) {
      results = results.filter(p => p.source === filters.source);
    }

    // 按標籤篩選（需包含所有指定標籤）
    if (filters.tags && filters.tags.length > 0) {
      results = results.filter(p => {
        return filters.tags.every(tag => p.tags?.includes(tag));
      });
    }

    // 按品質篩選
    if (filters.quality) {
      results = results.filter(p => p.quality === filters.quality);
    }

    // 按最低分數篩選
    if (filters.minScore !== undefined) {
      results = results.filter(p => (p.score || 0) >= filters.minScore);
    }

    // 按最高價格篩選
    if (filters.maxPrice !== undefined) {
      results = results.filter(p => (p.price || 0) <= filters.maxPrice);
    }

    return results;
  }

  /**
   * 取得統計資料
   */
  getStats() {
    const products = this.getAll();
    
    const stats = {
      total: products.length,
      valid: products.filter(p => !p.issues || p.issues.length === 0).length,
      invalid: products.filter(p => p.issues && p.issues.length > 0).length,
      avgScore: 0,
      avgPrice: 0,
      bySources: {},
      byQuality: {}
    };

    if (products.length > 0) {
      const validProducts = products.filter(p => p.score && p.price);
      stats.avgScore = Math.round(
        validProducts.reduce((sum, p) => sum + (p.score || 0), 0) / validProducts.length
      );
      stats.avgPrice = Math.round(
        validProducts.reduce((sum, p) => sum + (p.price || 0), 0) / validProducts.length
      );

      products.forEach(p => {
        stats.bySources[p.source || '未知'] = (stats.bySources[p.source || '未知'] || 0) + 1;
        stats.byQuality[p.quality || '未知'] = (stats.byQuality[p.quality || '未知'] || 0) + 1;
      });
    }

    return stats;
  }

  /**
   * 清空資料庫
   */
  clear() {
    fs.writeFileSync(this.filename, JSON.stringify({ products: [] }, null, 2));
    console.log('🗑️ 資料庫已清空');
  }
}

// 匯出單例實例
export const db = new JsonDatabase();
