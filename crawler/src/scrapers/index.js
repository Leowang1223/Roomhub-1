/**
 * 爬蟲適配器 - 統一包裝各個爬蟲
 */

// 從舊的 scrapers 資料夾匯入
export async function scrapeShopee(keyword, limit) {
  const { scrapeShopee: originalScraper } = await import('../../scrapers/shopee.js');
  return originalScraper(keyword, limit);
}

export async function scrapeIkea(keyword, limit) {
  const { scrapeIkea: originalScraper } = await import('../../scrapers/ikea.js');
  return originalScraper(keyword, limit);
}

export async function scrapeHola(keyword, limit) {
  const { scrapeHola: originalScraper } = await import('../../scrapers/hola.js');
  return originalScraper(keyword, limit);
}

export async function scrapeZara(keyword, limit) {
  const { scrapeZara: originalScraper } = await import('../../scrapers/zara.js');
  return originalScraper(keyword, limit);
}

export async function scrapeAmazon(keyword, limit) {
  const { scrapeAmazon: originalScraper } = await import('../../scrapers/amazon.js');
  return originalScraper(keyword, limit);
}
