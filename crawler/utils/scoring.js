/**
 * 評分模組 - 計算商品熱門度分數
 */

/**
 * 計算商品熱門度分數
 * @param {object} product - 商品物件
 * @returns {number} - 熱門度分數（0-165 範圍，可選 normalize）
 */
export function scoreProduct(product) {
  const { rating = 0, reviews = 0, sold = 0, price = 0, source = '' } = product;

  // 評分分數（滿分 100）
  const ratingScore = rating * 20;

  // 評論分數（最多 +20）
  const reviewScore = Math.min(reviews / 100, 1) * 20;

  // 銷量分數（最多 +30）
  const soldScore = Math.min(sold / 500, 1) * 30;

  // 價格因子（平價加分）
  let priceFactor = 0;
  if (price < 1000) priceFactor = 10;
  else if (price < 5000) priceFactor = 5;

  // 來源加分（品牌信任度）
  let sourceBonus = 0;
  if (source.toLowerCase() === 'ikea') sourceBonus = 5;

  const totalScore = ratingScore + reviewScore + soldScore + priceFactor + sourceBonus;

  return Math.round(totalScore * 10) / 10; // 保留一位小數
}

/**
 * 將分數正規化到 0-100 區間
 * @param {number} score - 原始分數
 * @param {number} maxScore - 最大可能分數（預設 165）
 * @returns {number} - 正規化後的分數（0-100）
 */
export function normalizeScore(score, maxScore = 165) {
  const normalized = (score / maxScore) * 100;
  return Math.round(Math.min(100, Math.max(0, normalized)) * 10) / 10;
}

/**
 * 批次計算多個商品的分數
 * @param {array} products - 商品陣列
 * @param {boolean} normalize - 是否正規化
 * @returns {array} - 帶有分數的商品陣列
 */
export function scoreProducts(products, normalize = false) {
  return products.map(p => {
    const rawScore = scoreProduct(p);
    const score = normalize ? normalizeScore(rawScore) : rawScore;
    return { ...p, score };
  });
}
