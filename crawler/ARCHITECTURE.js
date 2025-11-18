/**
 * 系統架構總覽
 * Multi-Website E-Commerce Crawler System
 */

/*
============================================================
📦 專案結構
============================================================

/店商爬蟲
├── index.js              # 主控程式（爬蟲執行器）
├── test.js               # 測試程式（使用模擬資料）
├── query.js              # 資料庫查詢工具
├── db.js                 # 資料庫層（JSON 儲存）
├── config.js             # 系統配置
├── examples.js           # 使用範例
├── products.json         # 商品資料庫（自動生成）
│
├── /scrapers/            # 爬蟲模組層
│   ├── shopee.js         # 蝦皮（Playwright 動態）
│   ├── ikea.js           # IKEA（Cheerio 靜態）
│   ├── zara.js           # ZARA（Cheerio 靜態）
│   ├── hola.js           # HOLA（Cheerio 靜態）
│   └── amazon.js         # Amazon（Cheerio 靜態）
│
└── /utils/               # 工具模組層
    ├── tagging.js        # 標籤生成（風格/價格/品質/功能）
    ├── scoring.js        # 評分計算（熱門度分數）
    ├── qualityCheck.js   # 品質檢查（驗證/去重/異常偵測）
    ├── antiBot.js        # 反爬措施（UA/延遲/滾動）
    └── fetchHtml.js      # HTML 抓取工具

============================================================
🎯 系統功能模組
============================================================

【1. 爬蟲層 (Scrapers)】
  - 支援 5 個電商網站（可擴充）
  - 動態網站：Playwright（Shopee）
  - 靜態網站：Cheerio（IKEA/ZARA/HOLA/Amazon）
  - 統一輸出格式：
    {
      title, price, currency, imageUrl, productUrl,
      rating, reviews, sold, source
    }

【2. 標籤系統 (Tagging)】
  ✅ 風格標籤（8 種）
     - 北歐風、日系、工業風、現代風、奢華、
       鄉村風、可愛風、辦公風
     - 基於關鍵字匹配 + 優先權計分
     - 返回前 2-3 個最匹配標籤

  ✅ 價格帶標籤（4 級）
     - 平價 (<999)
     - 中價 (1000-4999)
     - 高價 (5000-14999)
     - 頂級 (≥15000)

  ✅ 品質標籤（5 級）
     - 熱銷高評（rating≥4.7 && reviews>100）
     - 高評價（rating≥4.5 && reviews>50）
     - 穩定銷售（rating≥4.0 && sold>100）
     - 新上架（sold<10 || rating=0）
     - 需檢查（rating<3.8）

  ✅ 功能標籤
     - 材質：木製、金屬、布面、塑膠、藤編
     - 空間：臥室用、廚房用、客廳用、辦公用
     - 家電：涼感、取暖、淨化、清潔

【3. 評分系統 (Scoring)】
  計算公式：
    score = rating×20 + min(reviews/100,1)×20 
            + min(sold/500,1)×30 + priceFactor + sourceBonus

  - 滿分約 165（可正規化到 0-100）
  - 平價商品加分（< 1000: +10, < 5000: +5）
  - 品牌信任加分（IKEA: +5）

【4. 品質檢查 (Quality Control)】
  ✅ 欄位完整性
     - 缺少 title/price → 忽略

  ✅ 異常偵測
     - rating < 3.0 且 reviews > 10 → 標記「負評高」
     - price < 平均×0.3 → 標記「異常低價」

  ✅ 重複檢測
     - 相同 productUrl → 去重
     - 相同 title+price±10%+source → 視為重複

【5. 資料庫層 (Database)】
  - 使用 JSON 檔案儲存（輕量化）
  - 自動去重（以 productUrl 為鍵）
  - 支援查詢：tags, minScore, maxPrice, source, quality
  - 統計功能：各來源/品質分佈、平均分數/價格

【6. 反爬策略 (Anti-bot)】
  ✅ User-Agent 輪替（6 種隨機）
  ✅ 隨機延遲（1-3 秒）
  ✅ 隨機滾動（動態網站）
  ✅ 併發控制（最多 3 個）
  ✅ 視窗大小隨機化

============================================================
🚀 使用方式
============================================================

【快速開始】
  1. 安裝依賴：npm install
  2. 安裝瀏覽器：npx playwright install
  3. 執行測試：node test.js
  4. 爬取商品：node index.js "沙發" 5

【主要命令】
  # 爬蟲
  node index.js <關鍵字> [每站數量]
  node index.js "書桌" 10

  # 查詢
  node query.js --stats                    # 統計
  node query.js --tags 北歐風              # 標籤查詢
  node query.js --quality 熱銷高評         # 品質查詢
  node query.js --source IKEA --maxPrice 10000  # 組合查詢

  # 測試
  node test.js                             # 完整流程測試

【程式化使用】
  import { scrapeShopee } from './scrapers/shopee.js';
  import { generateTags } from './utils/tagging.js';
  import { scoreProduct } from './utils/scoring.js';
  import { queryProducts } from './db.js';

  // 自訂爬蟲流程...

============================================================
📊 資料格式
============================================================

【商品物件（最終格式）】
{
  "title": "北歐風三人座布沙發 簡約現代客廳家具",
  "price": 8990,
  "currency": "TWD",
  "imageUrl": "https://example.com/sofa1.jpg",
  "productUrl": "https://shopee.tw/product/123",
  "rating": 4.8,
  "reviews": 234,
  "sold": 567,
  "source": "Shopee",
  "tags": ["北歐風", "極簡", "現代風", "高價", "熱銷高評", "布面", "客廳用"],
  "quality": "熱銷高評",
  "score": 88.5,
  "invalid": false,
  "updatedAt": "2025-11-10T15:13:34.182Z"
}

============================================================
🔧 技術棧
============================================================

  Runtime:      Node.js (ESM)
  動態爬蟲:     Playwright
  靜態爬蟲:     Cheerio + node-fetch
  併發控制:     p-limit
  資料儲存:     JSON (可擴充為 SQLite/MongoDB)

============================================================
✨ 特色功能
============================================================

  ✅ 模組化設計 - 每個功能獨立可測試
  ✅ 多網站統一 - 標準化資料格式
  ✅ 智能標籤 - 自動風格/價格/品質分類
  ✅ 熱門度評分 - 多因子綜合評分
  ✅ 品質管控 - 自動驗證與異常偵測
  ✅ 防封機制 - UA 輪替、延遲、限流
  ✅ 靈活查詢 - 多維度篩選與統計
  ✅ 易於擴充 - 新增網站只需新增 scraper

============================================================
📈 後續擴充方向
============================================================

  🔹 AI 標籤生成 - 使用 GPT-4 分析商品描述
  🔹 排程更新 - Cron job 定期更新熱門商品
  🔹 REST API - 提供 HTTP 查詢介面
  🔹 前端介面 - 視覺化瀏覽與搜尋
  🔹 圖片分析 - 用 Vision AI 辨識風格
  🔹 價格追蹤 - 記錄歷史價格變化
  🔹 推薦系統 - 根據風格推薦搭配商品

============================================================
*/

console.log('📘 系統架構總覽');
console.log('\n此檔案包含完整的系統架構說明');
console.log('請使用程式碼編輯器查看詳細註解\n');
