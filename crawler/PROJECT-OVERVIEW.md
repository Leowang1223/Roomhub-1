# 電商爬蟲系統 - 完整專案總覽

## 📋 專案資訊

**專案名稱**: 多網站電商爬蟲系統  
**架構模式**: 模組化、分層架構  
**語言**: JavaScript (ES6+)  
**執行環境**: Node.js  

## 🗂️ 完整目錄結構

```
店商爬蟲/
│
├── src/                              # 📦 模組化源碼（新架構）
│   ├── index.js                      # 主入口，匯出所有 API
│   │
│   ├── cli/                          # 🖥️ 命令行介面
│   │   ├── crawler.js               # 爬蟲執行入口
│   │   └── query.js                 # 查詢工具
│   │
│   ├── config/                       # ⚙️ 配置模組
│   │   └── index.js                 # 統一配置管理
│   │
│   ├── core/                         # 🚀 核心引擎
│   │   ├── crawler-engine.js        # 爬蟲引擎
│   │   └── index.js
│   │
│   ├── database/                     # 💾 資料庫層
│   │   ├── interface.js             # 資料庫接口
│   │   ├── json-db.js               # JSON 實作
│   │   └── index.js
│   │
│   ├── services/                     # 🔧 服務層
│   │   ├── tagging.service.js       # 標籤服務
│   │   ├── scoring.service.js       # 評分服務
│   │   ├── quality-check.service.js # 品質檢查服務
│   │   └── index.js
│   │
│   ├── utils/                        # 🛠️ 工具層
│   │   ├── anti-bot.js              # 反爬蟲工具
│   │   ├── fetch-html.js            # HTML 抓取
│   │   └── index.js
│   │
│   └── scrapers/                     # 🕷️ 爬蟲適配器
│       └── index.js                  # 包裝原有爬蟲
│
├── scrapers/                         # 🕸️ 原有爬蟲（向後相容）
│   ├── shopee.js                    # Shopee 爬蟲
│   ├── ikea.js                      # IKEA 爬蟲
│   ├── hola.js                      # HOLA 爬蟲
│   ├── zara.js                      # ZARA 爬蟲
│   └── amazon.js                    # Amazon 爬蟲
│
├── utils/                            # 🔨 原有工具（向後相容）
│   ├── tagging.js
│   ├── scoring.js
│   ├── qualityCheck.js
│   ├── antiBot.js
│   └── fetchHtml.js
│
├── 📄 主程式（向後相容）
│   ├── index.js                     # 舊版爬蟲入口
│   ├── query.js                     # 舊版查詢工具
│   ├── test.js                      # 舊版測試
│   ├── config.js                    # 舊版配置
│   └── db.js                        # 舊版資料庫
│
├── 📝 新增文檔
│   ├── README-MODULAR.md            # 模組化說明
│   ├── ARCHITECTURE.md              # 架構設計文檔
│   ├── EXAMPLES-MODULAR.md          # 使用範例
│   ├── MODULAR-SUMMARY.md           # 模組化總結
│   └── test-modular.js              # 模組化測試
│
├── 📊 數據與配置
│   ├── products.json                # 商品資料庫
│   ├── package.json                 # 專案配置
│   └── node_modules/                # 依賴套件
│
└── 📖 原有文檔
    ├── ARCHITECTURE.js              # 原架構說明
    └── examples.js                  # 原使用範例
```

## 🎯 核心功能

### 1. 多網站爬蟲
- ✅ Shopee 蝦皮購物
- ✅ IKEA 宜家家居
- ✅ HOLA 特力和樂
- ⚠️ ZARA (可選，主要服飾)
- ⚠️ Amazon (可選，需強反爬)

### 2. 智能標籤系統
**家具種類** (10種):
- 沙發、椅子、桌子、床架、櫃子
- 架子、茶几、餐桌、電視櫃、收納

**材質** (11種):
- 實木、木質、金屬、不鏽鋼
- 布面、皮革、玻璃、大理石
- 塑膠、藤編、絨布

**風格** (8種):
- 北歐風、日系、工業風、現代風
- 奢華、鄉村風、可愛、辦公風

**價格帶** (4種):
- 平價 (<1000)、中價 (1K-5K)
- 高價 (5K-15K)、頂級 (>15K)

**品質等級** (6種):
- 熱銷高評、高評價、穩定銷售
- 新上架、一般、需檢查

### 3. 多維度評分
- 評分 (30%)
- 評論數 (25%)
- 銷量 (20%)
- 價格合理性 (15%)
- 來源可信度 (10%)

### 4. 品質檢查
- 必要欄位檢查
- 價格合理性檢查
- 評分有效性檢查
- 重複商品檢測

### 5. 強大查詢功能
- 按標籤篩選
- 按品質等級篩選
- 按來源篩選
- 按分數範圍篩選
- 按價格範圍篩選
- 組合查詢

## 🚀 使用方式

### CLI 使用

```bash
# === 新版（推薦） ===

# 執行爬蟲
node src/cli/crawler.js "沙發" 5

# 查詢統計
node src/cli/query.js --stats

# 按標籤查詢
node src/cli/query.js --tags 沙發
node src/cli/query.js --tags 沙發,實木
node src/cli/query.js --tags 北歐風,中價

# 按品質查詢
node src/cli/query.js --quality 熱銷高評

# 組合查詢
node src/cli/query.js --tags 椅子 --minScore 80 --maxPrice 5000

# === 舊版（向後相容） ===

node index.js "書桌" 10
node query.js --tags 工業風
```

### 程式化使用

```javascript
// 方式 1: 使用新版模組化 API（推薦）
import { 
  crawlerEngine, 
  db, 
  taggingService,
  scoringService,
  config
} from './src/index.js';

// 執行爬蟲
await crawlerEngine.crawl('椅子', 10);

// 查詢資料
const products = db.query({ 
  tags: ['北歐風', '實木'],
  minScore: 80 
});

// 生成標籤
const tags = taggingService.generateTags(product);

// 方式 2: 使用舊版（向後相容）
import { scrapeShopee } from './scrapers/shopee.js';
import { generateTags } from './utils/tagging.js';
```

## 📊 技術棧

- **執行環境**: Node.js
- **模組系統**: ES6 Modules
- **爬蟲工具**: Playwright, Cheerio, node-fetch
- **併發控制**: p-limit
- **資料儲存**: JSON (可擴展 MongoDB 等)

## 🏗️ 架構特點

### 分層架構
```
CLI 層 → 核心層 → 服務層 → 資料層
                ↓
              工具層
```

### 設計模式
- 單例模式 (服務實例)
- 工廠模式 (爬蟲管理)
- 策略模式 (爬蟲策略)
- 適配器模式 (爬蟲包裝)
- 介面抽象 (資料庫接口)

### 設計原則
- 單一職責
- 開放封閉
- 依賴倒置
- 介面隔離
- 低耦合高內聚

## ✅ 測試狀態

```
✓ 標籤服務測試通過
✓ 評分服務測試通過
✓ 品質檢查服務測試通過
✓ 資料庫服務測試通過
✓ 查詢功能測試通過
✓ CLI 工具測試通過
```

## 📚 文檔索引

- **README-MODULAR.md** - 模組化架構完整說明
- **ARCHITECTURE.md** - 架構圖和設計模式詳解
- **EXAMPLES-MODULAR.md** - 詳細使用範例和最佳實踐
- **MODULAR-SUMMARY.md** - 模組化總結和對比
- **此文件** - 專案完整總覽

## 🎓 快速開始指南

### 1. 安裝依賴
```bash
npm install
```

### 2. 執行測試
```bash
# 測試模組化架構
node test-modular.js

# 測試完整功能
node test.js
```

### 3. 開始使用
```bash
# 爬取商品
node src/cli/crawler.js "沙發" 5

# 查詢資料
node src/cli/query.js --stats
node src/cli/query.js --tags 沙發,實木
```

## 🔧 擴展指南

### 新增爬蟲
1. 在 `scrapers/` 建立新爬蟲檔案
2. 在 `src/scrapers/index.js` 匯出
3. 在 CLI 中註冊到引擎

### 新增服務
1. 在 `src/services/` 建立服務檔案
2. 在 `src/services/index.js` 匯出
3. 在需要的地方使用

### 更換資料庫
1. 實作 `DatabaseInterface`
2. 替換 `db` 實例

## 🎉 專案成就

- ✅ 完整的模組化架構
- ✅ 清晰的代碼組織
- ✅ 詳盡的文檔說明
- ✅ 完善的功能測試
- ✅ 向後相容性
- ✅ 易於擴展維護
- ✅ 生產就緒

專案已準備好用於實際應用和進一步開發！🚀
