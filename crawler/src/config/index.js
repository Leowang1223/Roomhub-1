/**
 * 配置模組 - 統一管理系統配置
 */

export const config = {
  // 爬蟲設定
  crawler: {
    concurrencyLimit: 3,
    defaultLimit: 10,
    delay: {
      min: 1000,
      max: 3000
    },
    enabled: {
      shopee: true,
      ikea: true,
      zara: false,
      hola: true,
      amazon: false
    }
  },

  // 標籤設定
  tagging: {
    maxStyleTags: 3,
    priceRanges: {
      low: 999,
      mid: 5000,
      high: 15000
    }
  },

  // 評分設定
  scoring: {
    normalize: true,
    maxRawScore: 165,
    weights: {
      rating: 30,
      reviews: 25,
      sold: 20,
      price: 15,
      availability: 10
    }
  },

  // 品質檢查設定
  qualityCheck: {
    minPrice: 100,
    maxPrice: 1000000,
    minRating: 0,
    maxRating: 5,
    enableDuplicateCheck: true
  },

  // 資料庫設定
  database: {
    filename: 'products.json',
    autoBackup: true,
    backupDir: 'backups'
  }
};

/**
 * 取得配置值
 * @param {string} path - 配置路徑，如 'crawler.concurrencyLimit'
 * @returns {any} - 配置值
 */
export function getConfig(path) {
  return path.split('.').reduce((obj, key) => obj?.[key], config);
}

/**
 * 更新配置值
 * @param {string} path - 配置路徑
 * @param {any} value - 新值
 */
export function setConfig(path, value) {
  const keys = path.split('.');
  const lastKey = keys.pop();
  const target = keys.reduce((obj, key) => obj[key], config);
  target[lastKey] = value;
}
