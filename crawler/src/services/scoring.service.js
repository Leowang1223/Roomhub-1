/**
 * 評分服務 - 封裝商品評分邏輯
 */
import { config } from '../config/index.js';

export class ScoringService {
  /**
   * 計算商品分數
   */
  scoreProduct(product) {
    const { rating = 0, reviews = 0, sold = 0, price = 0, source = '' } = product;
    const weights = config.scoring.weights;

    // 評分分數 (0-30)
    const ratingScore = (rating / 5) * weights.rating;

    // 評論數分數 (0-25)
    const reviewScore = Math.min(reviews / 100, 1) * weights.reviews;

    // 銷量分數 (0-20)
    const soldScore = Math.min(sold / 500, 1) * weights.sold;

    // 價格合理性分數 (0-15)
    let priceScore = weights.price;
    if (price < 100 || price > 100000) {
      priceScore *= 0.5;
    }

    // 來源可信度分數 (0-10)
    const sourceReliability = {
      'IKEA': 10,
      'HOLA': 9,
      'Shopee': 8,
      'ZARA': 7,
      'Amazon': 9
    };
    const availScore = sourceReliability[source] || weights.availability;

    const rawScore = ratingScore + reviewScore + soldScore + priceScore + availScore;

    return config.scoring.normalize ? this.normalizeScore(rawScore) : rawScore;
  }

  /**
   * 正規化分數到 0-100
   */
  normalizeScore(rawScore) {
    return Math.round((rawScore / config.scoring.maxRawScore) * 100);
  }
}

// 匯出單例實例
export const scoringService = new ScoringService();
