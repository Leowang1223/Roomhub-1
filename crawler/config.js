/**
 * 系統配置檔
 */
export const config = {
  // 爬蟲設定
  crawler: {
    // 併發限制
    concurrencyLimit: 3,

    // 每個網站預設抓取數量
    defaultLimit: 10,

    // 延遲設定（毫秒）
    delay: {
      min: 1000,
      max: 3000
    },

    // 啟用的爬蟲
    enabled: {
      shopee: true,
      ikea: true,
      zara: false,  // 主要賣服飾
      hola: true,
      amazon: false // 需要更強反爬措施
    }
  },

  // 標籤設定
  tagging: {
    // 最多生成的風格標籤數量
    maxStyleTags: 3,

    // 價格分層（TWD）
    priceRanges: {
      low: 999,
      mid: 5000,
      high: 15000
    }
  },

  // 評分設定
  scoring: {
    // 是否正規化分數到 0-100
    normalize: true,

    // 最大原始分數
    maxRawScore: 165,

    // 評分權重
    weights: {
      rating: 20,
      reviews: 20,
      sold: 30,
      price: 10,
      source: 5
    }
  },

  // 品質檢查設定
  qualityCheck: {
    // 最低評分門檻
    minRating: 3.8,

    // 負評門檻
    badRatingThreshold: 3.0,
    badRatingReviewsMin: 10,

    // 異常低價比例
    abnormalPriceRatio: 0.3
  },

  // 資料庫設定
  database: {
    // JSON 檔案路徑
    file: 'products.json'
  }
};
