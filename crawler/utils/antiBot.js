/**
 * 反爬蟲策略模組
 */

// User-Agent 列表
const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
];

/**
 * 取得隨機 User-Agent
 * @returns {string} - User-Agent 字串
 */
export function getRandomUserAgent() {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

/**
 * 隨機延遲
 * @param {number} minMs - 最小延遲（毫秒）
 * @param {number} maxMs - 最大延遲（毫秒）
 * @returns {Promise<void>}
 */
export function randomDelay(minMs = 1000, maxMs = 3000) {
  const delay = minMs + Math.random() * (maxMs - minMs);
  return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Playwright 頁面設定（含反爬措施）
 * @param {object} page - Playwright page 物件
 */
export async function setupAntiBot(page) {
  // 設定隨機 User-Agent
  await page.setExtraHTTPHeaders({
    'User-Agent': getRandomUserAgent(),
    'Accept-Language': 'zh-TW,zh;q=0.9,en-US;q=0.8,en;q=0.7',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
  });

  // 隨機視窗大小
  const width = 1200 + Math.floor(Math.random() * 400);
  const height = 800 + Math.floor(Math.random() * 400);
  await page.setViewportSize({ width, height });
}

/**
 * 模擬隨機滾動
 * @param {object} page - Playwright page 物件
 */
export async function randomScroll(page) {
  const scrolls = 2 + Math.floor(Math.random() * 3); // 2-4 次滾動

  for (let i = 0; i < scrolls; i++) {
    const scrollAmount = 300 + Math.random() * 500;
    await page.evaluate((amount) => {
      window.scrollBy(0, amount);
    }, scrollAmount);
    await randomDelay(500, 1500);
  }

  // 滾回頂部
  await page.evaluate(() => window.scrollTo(0, 0));
  await randomDelay(300, 800);
}

/**
 * Fetch 請求的反爬設定
 * @returns {object} - fetch options
 */
export function getFetchOptions() {
  return {
    headers: {
      'User-Agent': getRandomUserAgent(),
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'zh-TW,zh;q=0.9,en-US;q=0.8,en;q=0.7',
      'Accept-Encoding': 'gzip, deflate, br',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1'
    }
  };
}
