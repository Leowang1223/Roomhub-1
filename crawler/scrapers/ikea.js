/**
 * IKEA 爬蟲模組（Cheerio - 靜態網站）
 */
import * as cheerio from 'cheerio';
import { fetchHtml } from '../utils/fetchHtml.js';

/**
 * 爬取 IKEA 商品
 * @param {string} keyword - 搜尋關鍵字
 * @param {number} limit - 限制數量
 * @returns {Promise<array>} - 商品陣列
 */
export async function scrapeIkea(keyword, limit = 10) {
  console.log(`🔍 開始爬取 IKEA: "${keyword}"`);

  try {
    const url = `https://www.ikea.com/tw/zh/search/products/?q=${encodeURIComponent(keyword)}`;
    const html = await fetchHtml(url);

    if (!html) {
      console.error('❌ IKEA: 無法取得 HTML');
      return [];
    }

    const $ = cheerio.load(html);
    const items = [];

    // IKEA 商品卡片選擇器（可能需要調整）
    $('.plp-fragment-wrapper, .product-compact, .pip-product-compact').each((i, el) => {
      if (items.length >= limit) return false;

      try {
        const $el = $(el);

        // 標題
        const title = $el.find('.pip-header-section__title, .pip-product-compact__name, h3').first().text().trim();
        if (!title) return;

        // 價格
        const priceText = $el.find('.pip-price__integer, .pip-product-compact__price-value').first().text().trim();
        const price = parseInt(priceText.replace(/[^\d]/g, '')) || 0;

        // 圖片
        const imageUrl = $el.find('img').first().attr('src') || '';

        // 商品連結
        let productUrl = $el.find('a').first().attr('href') || '';
        if (productUrl && !productUrl.startsWith('http')) {
          productUrl = 'https://www.ikea.com' + productUrl;
        }

        // 評分與評論（IKEA 可能沒有直接顯示）
        const ratingText = $el.find('.pip-rating, [class*="rating"]').first().text();
        const rating = parseFloat(ratingText) || 0;

        const reviewText = $el.find('.pip-review-count, [class*="review"]').first().text();
        const reviews = parseInt(reviewText.replace(/[^\d]/g, '')) || 0;

        items.push({
          title,
          price,
          currency: 'TWD',
          imageUrl,
          productUrl,
          rating,
          reviews,
          sold: 0, // IKEA 通常不顯示銷量
          source: 'IKEA'
        });
      } catch (err) {
        console.error('解析商品時出錯:', err.message);
      }
    });

    console.log(`✅ IKEA: 找到 ${items.length} 個商品`);
    return items;

  } catch (error) {
    console.error('❌ IKEA 爬蟲錯誤:', error.message);
    return [];
  }
}
