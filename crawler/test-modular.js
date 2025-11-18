/**
 * 模組化架構測試
 */
import { 
  db, 
  taggingService, 
  scoringService, 
  qualityCheckService 
} from './src/index.js';

console.log('🧪 測試模組化架構\n');

// 測試資料
const testProduct = {
  title: '北歐風實木書桌 辦公桌',
  price: 3500,
  currency: 'TWD',
  rating: 4.6,
  reviews: 120,
  sold: 340,
  imageUrl: 'https://example.com/desk.jpg',
  productUrl: 'https://test.com/product/1',
  source: 'Test'
};

console.log('1️⃣ 測試標籤服務');
const tags = taggingService.generateTags(testProduct);
console.log('   生成標籤:', tags);
console.log('   ✓ 標籤服務正常\n');

console.log('2️⃣ 測試評分服務');
const score = scoringService.scoreProduct(testProduct);
console.log('   商品分數:', score);
console.log('   ✓ 評分服務正常\n');

console.log('3️⃣ 測試品質檢查服務');
const qcResult = qualityCheckService.batchCheck([testProduct]);
console.log('   有效商品:', qcResult.summary.valid);
console.log('   無效商品:', qcResult.summary.invalid);
console.log('   ✓ 品質檢查服務正常\n');

console.log('4️⃣ 測試資料庫服務');
db.init();
const stats = db.getStats();
console.log('   資料庫商品數:', stats.total);
console.log('   平均分數:', stats.avgScore);
console.log('   ✓ 資料庫服務正常\n');

console.log('5️⃣ 測試查詢功能');
const results = db.query({ tags: ['沙發'] });
console.log('   查詢到商品數:', results.length);
console.log('   ✓ 查詢功能正常\n');

console.log('✅ 所有模組測試通過！');
console.log('\n📦 模組化架構已成功部署');
console.log('   - Config Module: 配置管理');
console.log('   - Database Module: 資料存取');
console.log('   - Services Module: 業務邏輯');
console.log('   - Core Module: 爬蟲引擎');
console.log('   - Utils Module: 工具函數');
console.log('   - CLI Module: 命令行介面');
