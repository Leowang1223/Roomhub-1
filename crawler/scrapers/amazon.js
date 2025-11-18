/**
 * Amazon 爬蟲模組（Cheerio - 靜態網站）
 */
import * as cheerio from 'cheerio';
import { fetchHtml } from '../utils/fetchHtml.js';

/**
 * 爬取 Amazon 商品
 * @param {string} keyword - 搜尋關鍵字
 * @param {number} limit - 限制數量
 * @returns {Promise<array>} - 商品陣列
 */
export async function scrapeAmazon(keyword, limit = 10) {
  console.log(`🔍 開始爬取 Amazon: "${keyword}"`);

  try {
    // 使用 Amazon.com 或 Amazon.co.jp（台灣較常用日本站）
    const url = `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}`;
    const html = await fetchHtml(url);

    if (!html) {
      console.log('⚠️ Amazon: 無法取得 HTML（可能需要更強的反爬措施）');
      return [];
    }

    const $ = cheerio.load(html);
    const items = [];

    // Amazon 商品選擇器
    $('[data-component-type="s-search-result"], .s-result-item').each((i, el) => {
      if (items.length >= limit) return false;

      const $el = $(el);

      // 標題
      const title = $el.find('h2 a span, .s-title-instructions-style span').first().text().trim();
      if (!title) return;

      // 價格
      const priceWhole = $el.find('.a-price-whole').first().text().trim();
      const price = parseInt(priceWhole.replace(/[^\d]/g, '')) || 0;

      // 圖片
      const imageUrl = $el.find('.s-image').first().attr('src') || '';

      // 連結
      let productUrl = $el.find('h2 a').first().attr('href') || '';
      if (productUrl && !productUrl.startsWith('http')) {
        productUrl = 'https://www.amazon.co.jp' + productUrl;
      }

      // 評分
      const ratingText = $el.find('.a-icon-alt').first().text();
      const ratingMatch = ratingText.match(/(\d+\.?\d*)/);
      const rating = ratingMatch ? parseFloat(ratingMatch[1]) : 0;

      // 評論數
      const reviewText = $el.find('.a-size-base.s-underline-text').first().text();
      const reviews = parseInt(reviewText.replace(/[^\d]/g, '')) || 0;

      if (title && productUrl) {
        items.push({
          title,
          price,
          currency: 'JPY',
          imageUrl,
          productUrl,
          rating,
          reviews,
          sold: 0, // Amazon 不直接顯示銷量
          source: 'Amazon'
        });
      }
    });

    console.log(`✅ Amazon: 找到 ${items.length} 個商品`);
    return items;

  } catch (error) {
    console.error('❌ Amazon 爬蟲錯誤:', error.message);
    return [];
  }
}
