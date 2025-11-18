# 專案模組化架構

## 🏗️ 架構圖

```
┌─────────────────────────────────────────────────────────────┐
│                        CLI 層 (Entry)                        │
│  ┌──────────────────┐              ┌──────────────────┐     │
│  │  crawler.js      │              │    query.js      │     │
│  │  (爬蟲執行入口)   │              │   (查詢工具)      │     │
│  └────────┬─────────┘              └─────────┬────────┘     │
└───────────┼────────────────────────────────────┼─────────────┘
            │                                    │
            ▼                                    ▼
┌─────────────────────────────────────────────────────────────┐
│                      核心層 (Core)                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              CrawlerEngine (爬蟲引擎)                 │   │
│  │  • 流程控制                                          │   │
│  │  • 併發管理                                          │   │
│  │  • 結果整合                                          │   │
│  └────────┬─────────────────────────────────────────────┘   │
└───────────┼─────────────────────────────────────────────────┘
            │
            ├────────────────┬─────────────────┬──────────────┐
            ▼                ▼                 ▼              ▼
┌──────────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│   服務層         │ │  資料庫層    │ │  爬蟲層      │ │  工具層      │
│  (Services)      │ │ (Database)   │ │ (Scrapers)   │ │  (Utils)     │
├──────────────────┤ ├──────────────┤ ├──────────────┤ ├──────────────┤
│ • TaggingService │ │ • Interface  │ │ • Shopee     │ │ • AntiBot    │
│   標籤生成       │ │   資料庫接口 │ │ • IKEA       │ │   反爬蟲     │
│                  │ │              │ │ • HOLA       │ │              │
│ • ScoringService │ │ • JsonDB     │ │ • ZARA       │ │ • FetchHtml  │
│   商品評分       │ │   JSON實作   │ │ • Amazon     │ │   HTML抓取   │
│                  │ │              │ │              │ │              │
│ • QualityCheck   │ │ • MongoDB    │ │ • [擴展]     │ │ • [擴展]     │
│   品質檢查       │ │   [可擴展]   │ │              │ │              │
└──────────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
            │                │                │                │
            └────────────────┴────────────────┴────────────────┘
                                    │
                                    ▼
                          ┌──────────────────┐
                          │   配置層         │
                          │   (Config)       │
                          ├──────────────────┤
                          │ • 爬蟲配置       │
                          │ • 評分權重       │
                          │ • 品質標準       │
                          │ • 資料庫設定     │
                          └──────────────────┘
```

## 📊 模組關係

### 依賴關係
```
CLI → Core → Services → Config
  ↓     ↓       ↓
Utils Database  ↓
        ↓       ↓
      Config ← ─┘
```

### 數據流向
```
1. 爬蟲執行流程:
   CLI → CrawlerEngine → Scrapers → 原始數據
                ↓
         Services (處理) → 標籤/評分/品質
                ↓
           Database → 儲存
                ↓
         CLI (輸出結果)

2. 查詢流程:
   CLI → Database.query() → 篩選 → CLI (輸出)
```

## 🎯 模組職責

### 1. CLI 層
- **職責**: 命令行介面，處理用戶輸入
- **文件**: `src/cli/crawler.js`, `src/cli/query.js`

### 2. Core 層
- **職責**: 爬蟲引擎，協調各模組工作
- **文件**: `src/core/crawler-engine.js`
- **功能**:
  - 註冊和管理爬蟲
  - 併發控制
  - 數據處理流程
  - 結果輸出

### 3. Services 層
- **職責**: 業務邏輯封裝
- **模組**:
  - `TaggingService`: 標籤生成
  - `ScoringService`: 評分計算
  - `QualityCheckService`: 品質檢查

### 4. Database 層
- **職責**: 數據持久化
- **設計**: 接口驅動，易於擴展
- **實作**: JsonDatabase (可擴展 MongoDB 等)

### 5. Scrapers 層
- **職責**: 網站數據抓取
- **設計**: 適配器模式，包裝原有爬蟲

### 6. Utils 層
- **職責**: 通用工具函數
- **功能**: 反爬蟲、HTML抓取等

### 7. Config 層
- **職責**: 統一配置管理
- **範圍**: 所有可配置參數

## 🔧 擴展點

### 1. 新增資料庫實作
```javascript
// src/database/mongodb.js
export class MongoDatabase extends DatabaseInterface {
  // 實作所有介面方法
}
```

### 2. 新增服務
```javascript
// src/services/recommendation.service.js
export class RecommendationService {
  recommend(product) { }
}
```

### 3. 新增爬蟲
```javascript
// scrapers/newsite.js
export async function scrapeNewSite(keyword, limit) { }

// src/scrapers/index.js
export { scrapeNewSite } from '../../scrapers/newsite.js';

// 註冊到引擎
crawlerEngine.registerScraper('NewSite', scrapeNewSite, true);
```

## 💡 設計模式

- **單例模式**: 各服務提供單例實例
- **工廠模式**: CrawlerEngine 創建和管理爬蟲
- **策略模式**: 不同的爬蟲策略
- **適配器模式**: 包裝原有爬蟲
- **依賴注入**: 通過參數傳遞依賴

## ✅ 優勢

1. **低耦合**: 模組間依賴最小化
2. **高內聚**: 相關功能集中管理
3. **易測試**: 每個模組可獨立測試
4. **易擴展**: 新增功能不影響現有代碼
5. **易維護**: 清晰的結構便於理解和修改
