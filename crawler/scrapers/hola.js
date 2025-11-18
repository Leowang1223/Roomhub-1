/**
 * HOLA 爬蟲模組（Cheerio - 靜態網站）
 */
import * as cheerio from 'cheerio';
import { fetchHtml } from '../utils/fetchHtml.js';

/**
 * 爬取 HOLA 商品
 * @param {string} keyword - 搜尋關鍵字
 * @param {number} limit - 限制數量
 * @returns {Promise<array>} - 商品陣列
 */
export async function scrapeHola(keyword, limit = 10) {
  console.log(`🔍 開始爬取 HOLA: "${keyword}"`);

  try {
    const url = `https://www.hola.com.tw/search?q=${encodeURIComponent(keyword)}`;
    const html = await fetchHtml(url);

    if (!html) {
      console.log('⚠️ HOLA: 無法取得 HTML');
      return [];
    }

    const $ = cheerio.load(html);
    const items = [];

    // HOLA 選擇器（需要實際測試調整）
    $('.product-item, .product-card, .item').each((i, el) => {
      if (items.length >= limit) return false;

      const $el = $(el);
      const title = $el.find('.product-name, .name, h3, h4').first().text().trim();
      const priceText = $el.find('.price, .product-price, .sale-price').first().text().trim();
      const price = parseInt(priceText.replace(/[^\d]/g, '')) || 0;
      const imageUrl = $el.find('img').first().attr('src') || $el.find('img').first().attr('data-src') || '';
      let productUrl = $el.find('a').first().attr('href') || '';

      if (title && productUrl) {
        if (!productUrl.startsWith('http')) {
          productUrl = 'https://www.hola.com.tw' + productUrl;
        }

        items.push({
          title,
          price,
          currency: 'TWD',
          imageUrl,
          productUrl,
          rating: 0,
          reviews: 0,
          sold: 0,
          source: 'HOLA'
        });
      }
    });

    console.log(`✅ HOLA: 找到 ${items.length} 個商品`);
    return items;

  } catch (error) {
    console.error('❌ HOLA 爬蟲錯誤:', error.message);
    return [];
  }
}
