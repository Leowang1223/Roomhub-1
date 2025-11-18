# 電商爬蟲系統 - 模組化架構

## 📁 專案結構

```
店商爬蟲/
├── src/                          # 源碼目錄（模組化）
│   ├── index.js                  # 主入口（匯出所有 API）
│   ├── config/                   # 配置模組
│   │   └── index.js             # 系統配置
│   ├── core/                     # 核心模組
│   │   ├── crawler-engine.js    # 爬蟲引擎
│   │   └── index.js
│   ├── database/                 # 資料庫模組
│   │   ├── interface.js         # 資料庫接口
│   │   ├── json-db.js           # JSON 實作
│   │   └── index.js
│   ├── services/                 # 服務層
│   │   ├── tagging.service.js   # 標籤服務
│   │   ├── scoring.service.js   # 評分服務
│   │   ├── quality-check.service.js  # 品質檢查服務
│   │   └── index.js
│   ├── utils/                    # 工具模組
│   │   ├── anti-bot.js          # 反爬蟲工具
│   │   ├── fetch-html.js        # HTML 抓取
│   │   └── index.js
│   ├── scrapers/                 # 爬蟲適配器
│   │   └── index.js             # 包裝原有爬蟲
│   └── cli/                      # CLI 介面
│       ├── crawler.js           # 爬蟲執行
│       └── query.js             # 查詢工具
├── scrapers/                     # 原有爬蟲（向後相容）
│   ├── shopee.js
│   ├── ikea.js
│   ├── hola.js
│   ├── zara.js
│   └── amazon.js
├── utils/                        # 原有工具（向後相容）
├── index.js                      # 舊版入口（向後相容）
├── query.js                      # 舊版查詢（向後相容）
├── package.json
└── README-MODULAR.md            # 本文件

```

## 🎯 模組化設計原則

### 1. **分層架構**
- **CLI 層**: 命令行介面
- **核心層**: 爬蟲引擎、流程控制
- **服務層**: 業務邏輯（標籤、評分、品質檢查）
- **資料層**: 資料庫操作
- **工具層**: 通用工具函數

### 2. **單一職責**
每個模組只負責一個明確的功能領域

### 3. **依賴注入**
通過參數傳遞依賴，而非硬編碼

### 4. **介面抽象**
定義標準介面，便於擴展和替換實作

## 🚀 使用方式

### 新版（模組化）

```bash
# 執行爬蟲
node src/cli/crawler.js "沙發" 5

# 查詢資料
node src/cli/query.js --stats
node src/cli/query.js --tags 沙發,實木 --minScore 80
```

### 程式化使用

```javascript
import { crawlerEngine, db, taggingService } from './src/index.js';
import { scrapeShopee } from './src/scrapers/index.js';

// 註冊自訂爬蟲
crawlerEngine.registerScraper('MyShop', myScraperFunc, true);

// 執行爬蟲
const result = await crawlerEngine.crawl('椅子', 10);

// 查詢資料
const products = db.query({ tags: ['北歐風'], minScore: 80 });

// 生成標籤
const tags = taggingService.generateTags(product);
```

## 📦 模組說明

### Config Module (配置模組)
統一管理所有配置參數

```javascript
import { config, getConfig, setConfig } from './src/config/index.js';

const limit = getConfig('crawler.concurrencyLimit');
setConfig('crawler.defaultLimit', 20);
```

### Database Module (資料庫模組)
提供標準資料庫介面，可輕鬆替換實作

```javascript
import { db } from './src/database/index.js';

db.init();
db.save(products, 'Shopee');
const results = db.query({ tags: ['沙發'] });
const stats = db.getStats();
```

### Services Module (服務模組)
封裝業務邏輯

```javascript
import { 
  taggingService, 
  scoringService, 
  qualityCheckService 
} from './src/services/index.js';

// 標籤服務
const tags = taggingService.generateTags(product);

// 評分服務
const score = scoringService.scoreProduct(product);

// 品質檢查服務
const qcResult = qualityCheckService.batchCheck(products);
```

### Core Module (核心模組)
爬蟲引擎，統一管理爬蟲流程

```javascript
import { crawlerEngine } from './src/core/index.js';

// 註冊爬蟲
crawlerEngine.registerScraper('MyShop', myFunc, true);

// 執行爬蟲
const result = await crawlerEngine.crawl('關鍵字', 10);
```

## 🔧 擴展指南

### 新增資料庫實作

```javascript
// src/database/mongodb.js
import { DatabaseInterface } from './interface.js';

export class MongoDatabase extends DatabaseInterface {
  init() { /* MongoDB 實作 */ }
  save(products, source) { /* 實作 */ }
  query(filters) { /* 實作 */ }
  // ...
}
```

### 新增服務

```javascript
// src/services/recommendation.service.js
export class RecommendationService {
  recommend(product) {
    // 推薦邏輯
  }
}
```

### 新增爬蟲

```javascript
// scrapers/pchome.js
export async function scrapePchome(keyword, limit) {
  // 爬蟲實作
}

// src/scrapers/index.js
export async function scrapePchome(keyword, limit) {
  const { scrapePchome: original } = await import('../../scrapers/pchome.js');
  return original(keyword, limit);
}

// 註冊
crawlerEngine.registerScraper('PChome', scrapePchome, true);
```

## ✅ 優點

1. **可維護性**: 清晰的模組劃分，易於理解和修改
2. **可測試性**: 每個模組可獨立測試
3. **可擴展性**: 新增功能不影響現有代碼
4. **可重用性**: 模組可在其他專案中重用
5. **向後相容**: 保留舊的入口，不影響現有使用

## 🔄 遷移指南

從舊版遷移到新版：

```javascript
// 舊版
import { scrapeShopee } from './scrapers/shopee.js';
import { generateTags } from './utils/tagging.js';
import { saveProducts } from './db.js';

// 新版
import { 
  scrapeShopee,
  taggingService,
  db 
} from './src/index.js';
```

## 📝 注意事項

- 舊版文件仍可正常使用（向後相容）
- 建議逐步遷移到新版架構
- 新功能建議基於新版開發
