/**
 * ZARA 爬蟲模組（Cheerio - 靜態網站）
 */
import * as cheerio from 'cheerio';
import { fetchHtml } from '../utils/fetchHtml.js';

/**
 * 爬取 ZARA 商品
 * @param {string} keyword - 搜尋關鍵字
 * @param {number} limit - 限制數量
 * @returns {Promise<array>} - 商品陣列
 */
export async function scrapeZara(keyword, limit = 10) {
  console.log(`🔍 開始爬取 ZARA: "${keyword}"`);

  try {
    // ZARA 主要是服飾，家具較少，此處為示範架構
    const url = `https://www.zara.com/tw/zh/search?searchTerm=${encodeURIComponent(keyword)}`;
    const html = await fetchHtml(url);

    if (!html) {
      console.log('⚠️ ZARA: 無法取得 HTML（可能需要動態爬蟲）');
      return [];
    }

    const $ = cheerio.load(html);
    const items = [];

    // ZARA 選擇器（需要實際測試調整）
    $('.product-grid-product, .product-item').each((i, el) => {
      if (items.length >= limit) return false;

      const $el = $(el);
      const title = $el.find('.product-name, .product-title').first().text().trim();
      const priceText = $el.find('.price, .product-price').first().text().trim();
      const price = parseInt(priceText.replace(/[^\d]/g, '')) || 0;
      const imageUrl = $el.find('img').first().attr('src') || '';
      let productUrl = $el.find('a').first().attr('href') || '';

      if (title && productUrl) {
        if (!productUrl.startsWith('http')) {
          productUrl = 'https://www.zara.com' + productUrl;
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
          source: 'ZARA'
        });
      }
    });

    console.log(`✅ ZARA: 找到 ${items.length} 個商品`);
    return items;

  } catch (error) {
    console.error('❌ ZARA 爬蟲錯誤:', error.message);
    return [];
  }
}
