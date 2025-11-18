/**
 * HTML 抓取工具
 */
import fetch from 'node-fetch';
import { getFetchOptions, randomDelay } from './anti-bot.js';

export async function fetchHtml(url, options = {}) {
  try {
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
