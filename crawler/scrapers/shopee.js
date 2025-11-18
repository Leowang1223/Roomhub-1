/**
 * Shopee 爬蟲模組（Playwright - 動態網站）
 */
import { chromium } from 'playwright';
import { setupAntiBot, randomDelay, randomScroll } from '../utils/antiBot.js';

/**
 * 爬取 Shopee 商品
 * @param {string} keyword - 搜尋關鍵字
 * @param {number} limit - 限制數量
 * @returns {Promise<array>} - 商品陣列
 */
export async function scrapeShopee(keyword, limit = 10) {
  console.log(`🔍 開始爬取 Shopee: "${keyword}"`);

  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await setupAntiBot(page);

    const searchUrl = `https://shopee.tw/search?keyword=${encodeURIComponent(keyword)}`;
    await page.goto(searchUrl, { waitUntil: 'networkidle', timeout: 30000 });

    // 等待商品載入
    await randomDelay(2000, 4000);

    // 隨機滾動以載入更多商品
    await randomScroll(page);

    // 提取商品資料
    const products = await page.$$eval('.shopee-search-item-result__item, .col-xs-2-4.shopee-search-item-result__item', nodes =>
      nodes.map(el => {
        try {
          // 標題
          const titleEl = el.querySelector('[data-sqe="name"], ._10Wbs-, .ie3A+n, ._1NoI8_');
          const title = titleEl?.innerText?.trim() || '';

          // 價格
          const priceEl = el.querySelector('[data-sqe="price"], ._29R_un, .ZEgDH9, ._1w9jLI');
          const priceText = priceEl?.innerText || '';
          const price = parseInt(priceText.replace(/[^\d]/g, '')) || 0;

          // 圖片
          const imgEl = el.querySelector('img');
          const imageUrl = imgEl?.src || imgEl?.dataset?.src || '';

          // 連結
          const linkEl = el.querySelector('a');
          const productUrl = linkEl?.href || '';

          // 銷量
          const soldText = el.innerText || '';
          const soldMatch = soldText.match(/已售出\s*(\d+[\d,.]*[萬千]?)/);
          let sold = 0;
          if (soldMatch) {
            const soldStr = soldMatch[1].replace(/,/g, '');
            if (soldStr.includes('萬')) {
              sold = parseInt(soldStr) * 10000;
            } else if (soldStr.includes('千')) {
              sold = parseInt(soldStr) * 1000;
            } else {
              sold = parseInt(soldStr) || 0;
            }
          }

          // 評分
          const ratingText = el.innerText || '';
          const ratingMatch = ratingText.match(/(\d+\.?\d*)\s*\⭐/);
          const rating = ratingMatch ? parseFloat(ratingMatch[1]) : 0;

          return {
            title,
            price,
            currency: 'TWD',
            imageUrl,
            productUrl: productUrl.startsWith('http') ? productUrl : `https://shopee.tw${productUrl}`,
            rating,
            reviews: 0, // Shopee 搜尋頁通常不直接顯示評論數
            sold,
            source: 'Shopee'
          };
        } catch (err) {
          return null;
        }
      }).filter(p => p && p.title)
    );

    await browser.close();

    const results = products.slice(0, limit);
    console.log(`✅ Shopee: 找到 ${results.length} 個商品`);
    return results;

  } catch (error) {
    console.error('❌ Shopee 爬蟲錯誤:', error.message);
    if (browser) await browser.close();
    return [];
  }
}
