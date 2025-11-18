# 模組化架構使用範例

## 🎯 基本使用

### 1. 使用 CLI 工具

```bash
# 執行爬蟲（新版）
node src/cli/crawler.js "沙發" 5

# 查詢資料（新版）
node src/cli/query.js --stats
node src/cli/query.js --tags 沙發,實木
node src/cli/query.js --tags 北歐風 --minScore 80
node src/cli/query.js --maxPrice 10000 --quality 熱銷高評

# 舊版仍可使用（向後相容）
node index.js "書桌" 10
node query.js --tags 工業風
```

### 2. 程式化使用

```javascript
// 匯入所需模組
import { 
  crawlerEngine, 
  db, 
  taggingService,
  scoringService,
  config
} from './src/index.js';

// 執行爬蟲
const result = await crawlerEngine.crawl('椅子', 10);

// 查詢資料
const products = db.query({ 
  tags: ['北歐風', '實木'],
  minScore: 80,
  maxPrice: 10000
});

// 生成標籤
const tags = taggingService.generateTags(product);

// 計算分數
const score = scoringService.scoreProduct(product);
```

## 🔧 進階使用

### 1. 自訂爬蟲

```javascript
import { crawlerEngine } from './src/core/index.js';

// 定義自己的爬蟲函數
async function scrapeMyShop(keyword, limit) {
  // 1. 構建搜尋 URL
  const url = `https://myshop.com/search?q=${keyword}`;
  
  // 2. 抓取並解析數據
  const products = []; // 解析邏輯...
  
  // 3. 返回標準格式
  return products.map(p => ({
    title: p.name,
    price: p.price,
    currency: 'TWD',
    productUrl: p.url,
    imageUrl: p.image,
    rating: p.rating,
    reviews: p.reviewCount,
    sold: p.soldCount
  }));
}

// 註冊到爬蟲引擎
crawlerEngine.registerScraper('MyShop', scrapeMyShop, true);

// 執行爬蟲
await crawlerEngine.crawl('商品關鍵字', 10);
```

### 2. 自訂資料庫

```javascript
import { DatabaseInterface } from './src/database/interface.js';
import { crawlerEngine } from './src/core/index.js';

// 實作自己的資料庫
class MongoDatabase extends DatabaseInterface {
  constructor(connectionString) {
    super();
    this.client = null; // MongoDB 客戶端
  }

  async init() {
    // 連接 MongoDB
  }

  async save(products, source) {
    // 儲存到 MongoDB
  }

  async query(filters) {
    // 從 MongoDB 查詢
  }

  async getStats() {
    // 統計資料
  }

  async clear() {
    // 清空資料
  }
}

// 使用自訂資料庫
const myDb = new MongoDatabase('mongodb://localhost:27017');
// 替換預設資料庫...
```

### 3. 自訂服務

```javascript
// 建立推薦服務
export class RecommendationService {
  /**
   * 基於使用者偏好推薦商品
   */
  recommend(userPreferences, products) {
    return products
      .filter(p => this.matchPreferences(p, userPreferences))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
  }

  matchPreferences(product, preferences) {
    // 檢查商品是否符合使用者偏好
    const tagMatch = preferences.tags?.some(tag => 
      product.tags?.includes(tag)
    );
    
    const priceMatch = !preferences.maxPrice || 
      product.price <= preferences.maxPrice;
    
    return tagMatch && priceMatch;
  }
}

// 使用推薦服務
import { db } from './src/database/index.js';

const recommendService = new RecommendationService();
const allProducts = db.getAll();
const recommendations = recommendService.recommend(
  { tags: ['北歐風'], maxPrice: 15000 },
  allProducts
);
```

### 4. 修改配置

```javascript
import { config, setConfig } from './src/config/index.js';

// 查看當前配置
console.log(config.crawler.concurrencyLimit); // 3

// 修改配置
setConfig('crawler.concurrencyLimit', 5);
setConfig('crawler.defaultLimit', 20);
setConfig('tagging.maxStyleTags', 5);

// 修改評分權重
setConfig('scoring.weights.rating', 35);
setConfig('scoring.weights.reviews', 30);
```

### 5. 批次處理

```javascript
import { crawlerEngine, db } from './src/index.js';

// 批次爬取多個關鍵字
const keywords = ['沙發', '書桌', '椅子', '床架'];

for (const keyword of keywords) {
  console.log(`\n處理關鍵字: ${keyword}`);
  await crawlerEngine.crawl(keyword, 10);
  
  // 每個關鍵字之間暫停一下
  await new Promise(resolve => setTimeout(resolve, 5000));
}

// 查看總結果
const stats = db.getStats();
console.log('\n總計:', stats);
```

### 6. 數據分析

```javascript
import { db } from './src/database/index.js';

// 取得所有商品
const products = db.getAll();

// 按來源分析
const bySource = products.reduce((acc, p) => {
  acc[p.source] = acc[p.source] || [];
  acc[p.source].push(p);
  return acc;
}, {});

console.log('各來源平均價格:');
Object.entries(bySource).forEach(([source, items]) => {
  const avgPrice = items.reduce((sum, p) => sum + p.price, 0) / items.length;
  console.log(`${source}: NT$ ${Math.round(avgPrice)}`);
});

// 標籤統計
const tagCounts = {};
products.forEach(p => {
  p.tags?.forEach(tag => {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  });
});

console.log('\n熱門標籤:');
Object.entries(tagCounts)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 10)
  .forEach(([tag, count]) => {
    console.log(`${tag}: ${count}`);
  });
```

### 7. 匯出資料

```javascript
import { db } from './src/database/index.js';
import fs from 'fs';

// 匯出為 CSV
function exportToCSV(products, filename) {
  const headers = ['標題', '價格', '來源', '分數', '品質', '標籤'];
  const rows = products.map(p => [
    p.title,
    p.price,
    p.source,
    p.score,
    p.quality,
    p.tags?.join(';')
  ]);
  
  const csv = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');
  
  fs.writeFileSync(filename, csv, 'utf-8');
  console.log(`✅ 已匯出到 ${filename}`);
}

// 使用範例
const products = db.query({ minScore: 80 });
exportToCSV(products, 'high-score-products.csv');
```

### 8. 單元測試

```javascript
// test/services/tagging.test.js
import { taggingService } from '../../src/services/index.js';
import assert from 'assert';

describe('TaggingService', () => {
  it('應該正確識別家具種類', () => {
    const product = {
      title: '北歐風實木沙發',
      price: 8000
    };
    
    const tags = taggingService.generateTags(product);
    
    assert(tags.includes('沙發'), '應包含"沙發"標籤');
    assert(tags.includes('實木'), '應包含"實木"標籤');
    assert(tags.includes('北歐風'), '應包含"北歐風"標籤');
  });

  it('應該正確檢測價格標籤', () => {
    const tag1 = taggingService.detectPriceTag(500);
    const tag2 = taggingService.detectPriceTag(3000);
    const tag3 = taggingService.detectPriceTag(10000);
    
    assert.equal(tag1, '平價');
    assert.equal(tag2, '中價');
    assert.equal(tag3, '高價');
  });
});
```

## 📚 更多範例

查看專案中的以下文件：
- `test-modular.js` - 模組化架構測試
- `test.js` - 完整功能測試
- `examples.js` - 使用範例集合

## 🎓 最佳實踐

1. **使用模組化 API**: 優先使用 `src/index.js` 匯出的 API
2. **配置集中管理**: 通過 config 模組修改設定
3. **錯誤處理**: 適當處理爬蟲和資料庫錯誤
4. **數據驗證**: 使用 QualityCheckService 檢查數據品質
5. **併發控制**: 遵守網站的爬蟲規範，適當設置延遲
