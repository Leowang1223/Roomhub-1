/**
 * 品質檢查服務 - 封裝品質檢查邏輯
 */
import { config } from '../config/index.js';

export class QualityCheckService {
  /**
   * 批次品質檢查
   */
  batchCheck(products) {
    const valid = [];
    const invalid = [];
    const duplicates = [];
    const seenUrls = new Set();

    products.forEach(product => {
      const issues = this.checkProduct(product);

      // 檢查重複
      if (config.qualityCheck.enableDuplicateCheck && seenUrls.has(product.productUrl)) {
        duplicates.push(product);
        return;
      }
      seenUrls.add(product.productUrl);

      if (issues.length === 0) {
        valid.push(product);
      } else {
        invalid.push({ ...product, issues });
      }
    });

    return {
      valid,
      invalid,
      duplicates,
      summary: {
        total: products.length,
        valid: valid.length,
        invalid: invalid.length,
        duplicates: duplicates.length
      }
    };
  }

  /**
   * 檢查單一商品
   */
  checkProduct(product) {
    const issues = [];
    const { title, price, rating, productUrl } = product;

    // 必要欄位檢查
    if (!title || title.length < 3) {
      issues.push('標題過短或缺失');
    }

    if (!productUrl || !productUrl.startsWith('http')) {
      issues.push('無效的商品連結');
    }

    // 價格檢查
    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum < config.qualityCheck.minPrice) {
      issues.push('異常低價');
    }
    if (priceNum > config.qualityCheck.maxPrice) {
      issues.push('異常高價');
    }

    // 評分檢查
    if (rating !== undefined && rating !== null) {
      const ratingNum = parseFloat(rating);
      if (ratingNum < config.qualityCheck.minRating || ratingNum > config.qualityCheck.maxRating) {
        issues.push('評分異常');
      }
      if (ratingNum < 3.5) {
        issues.push('負評高');
      }
    }

    return issues;
  }
}

// 匯出單例實例
export const qualityCheckService = new QualityCheckService();
