/**
 * 品質檢查模組 - 資料驗證與異常檢測
 */

/**
 * 檢查商品資料品質
 * @param {object} product - 商品物件
 * @param {array} allProducts - 所有商品（用於計算平均值）
 * @returns {object} - { ...product, invalid, issues }
 */
export function checkQuality(product, allProducts = []) {
  const issues = [];
  let invalid = false;

  // 1. 欄位完整性檢查
  if (!product.title || product.title.trim() === '') {
    issues.push('缺少標題');
    invalid = true;
  }

  if (!product.price || product.price <= 0) {
    issues.push('缺少有效價格');
    invalid = true;
  }

  // 2. 評分異常檢查
  const { rating = 0, reviews = 0, sold = 0, price = 0 } = product;

  if (rating < 3.0 && reviews > 10) {
    issues.push('負評高');
    invalid = true;
  }

  // 3. 異常低價檢查（若有同類商品資料）
  if (allProducts.length > 0) {
    const avgPrice = allProducts.reduce((sum, p) => sum + (p.price || 0), 0) / allProducts.length;
    if (price > 0 && price < avgPrice * 0.3) {
      issues.push('異常低價');
      invalid = true;
    }
  }

  // 4. 資料邏輯檢查
  if (rating > 5 || rating < 0) {
    issues.push('評分異常');
    invalid = true;
  }

  if (reviews < 0 || sold < 0) {
    issues.push('數量異常');
    invalid = true;
  }

  return {
    ...product,
    invalid,
    issues: issues.length > 0 ? issues : undefined
  };
}

/**
 * 檢測重複商品
 * @param {object} product - 待檢查的商品
 * @param {array} existingProducts - 已存在的商品列表
 * @returns {boolean} - 是否重複
 */
export function isDuplicate(product, existingProducts) {
  return existingProducts.some(existing => {
    // 1. URL 完全相同
    if (product.productUrl && existing.productUrl === product.productUrl) {
      return true;
    }

    // 2. 標題相同 + 價格相近（±10%）+ 來源相同
    const titleMatch = existing.title === product.title;
    const sourceMatch = existing.source === product.source;
    const priceDiff = Math.abs(existing.price - product.price);
    const priceMatch = priceDiff <= existing.price * 0.1;

    return titleMatch && sourceMatch && priceMatch;
  });
}

/**
 * 批次品質檢查
 * @param {array} products - 商品陣列
 * @returns {object} - { valid, invalid, duplicates }
 */
export function batchQualityCheck(products) {
  const validProducts = [];
  const invalidProducts = [];
  const duplicates = [];

  products.forEach(product => {
    // 品質檢查
    const checked = checkQuality(product, products);

    // 重複檢查
    if (isDuplicate(product, validProducts)) {
      duplicates.push(product);
      return;
    }

    if (checked.invalid) {
      invalidProducts.push(checked);
    } else {
      validProducts.push(checked);
    }
  });

  return {
    valid: validProducts,
    invalid: invalidProducts,
    duplicates,
    summary: {
      total: products.length,
      valid: validProducts.length,
      invalid: invalidProducts.length,
      duplicates: duplicates.length
    }
  };
}
