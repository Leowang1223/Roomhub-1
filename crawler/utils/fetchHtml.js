/**
 * HTML 抓取工具（用於靜態網站）
 */
import fetch from 'node-fetch';
import { getFetchOptions, randomDelay } from './antiBot.js';

/**
 * 抓取 HTML 內容
 * @param {string} url - 目標 URL
 * @param {object} options - 額外選項
 * @returns {Promise<string>} - HTML 內容
 */
export async function fetchHtml(url, options = {}) {
  try {
    // 隨機延遲
    await randomDelay(500, 1500);

    const fetchOptions = {
      ...getFetchOptions(),
      ...options
    };

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.text();
  } catch (error) {
    console.error(`❌ 抓取失敗 ${url}:`, error.message);
    return null;
  }
}
