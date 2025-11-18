/**
 * 標籤生成模組 - 風格、價格、品質、功能標籤
 */

// 風格標籤規則（關鍵字 → 中文標籤）
const STYLE_RULES = [
  {
    tags: ['北歐風', '極簡', '木質調'],
    keywords: ['scandi', 'scandinavian', 'ikea', 'birch', 'white', 'minimal', 'beech', 'ash', '北歐', '極簡'],
    priority: 10
  },
  {
    tags: ['日系', '自然', '簡約'],
    keywords: ['muji', 'nitori', 'simple', 'natural', 'light wood', '布面', '日式', '無印', '原木'],
    priority: 9
  },
  {
    tags: ['工業風', '鐵件', '復古'],
    keywords: ['industrial', 'iron', 'metal', 'pipe', 'vintage', 'black frame', '工業', '鐵', '金屬'],
    priority: 8
  },
  {
    tags: ['現代風', '高質感'],
    keywords: ['modern', 'sleek', 'glass', 'chrome', '黑白灰', '現代', '都會'],
    priority: 7
  },
  {
    tags: ['奢華', '大理石', '金屬質感'],
    keywords: ['luxury', 'marble', 'gold', 'velvet', 'royal', '奢華', '大理石', '高級'],
    priority: 6
  },
  {
    tags: ['鄉村風', '復古木', '溫馨'],
    keywords: ['farmhouse', 'rustic', 'vintage', 'pastel', 'shabby', '鄉村', '田園'],
    priority: 5
  },
  {
    tags: ['可愛', '少女風', '軟萌'],
    keywords: ['cute', 'pink', 'kawaii', 'cartoon', 'pastel', '可愛', '少女', '粉色'],
    priority: 4
  },
  {
    tags: ['辦公風', '專業', '功能型'],
    keywords: ['office', 'ergonomic', 'executive', 'professional', '辦公', '人體工學'],
    priority: 3
  }
];

// 材質標籤（更詳細）
const MATERIAL_RULES = {
  '實木': ['solid wood', 'oak', 'pine', 'walnut', 'teak', 'mahogany', '實木', '橡木', '胡桃木', '柚木', '櫸木'],
  '木質': ['wood', 'wooden', 'timber', 'plywood', 'mdf', '木', '木製', '木板'],
  '金屬': ['metal', 'steel', 'iron', 'aluminum', 'brass', '金屬', '鋼', '鐵', '鋁', '銅'],
  '不鏽鋼': ['stainless steel', 'stainless', '不鏽鋼', '不銹鋼'],
  '布面': ['fabric', 'cloth', 'linen', 'cotton', 'upholstery', '布', '棉', '亞麻', '布料'],
  '皮革': ['leather', 'genuine leather', 'pu leather', '皮', '皮革', '真皮', 'PU皮'],
  '玻璃': ['glass', 'tempered glass', '玻璃', '強化玻璃'],
  '大理石': ['marble', 'stone', '大理石', '石材', '石紋'],
  '塑膠': ['plastic', 'polymer', 'acrylic', '塑膠', '塑料', '壓克力'],
  '藤編': ['rattan', 'wicker', 'bamboo', 'cane', '藤', '竹', '藤編'],
  '絨布': ['velvet', 'suede', '絨', '絨布', '麂皮']
};

// 家具種類標籤
const FURNITURE_TYPE_RULES = {
  '沙發': ['sofa', 'couch', 'settee', 'loveseat', '沙發'],
  '椅子': ['chair', 'stool', 'seat', '椅', '座椅', '凳子'],
  '桌子': ['table', 'desk', '桌', '書桌', '工作桌'],
  '床架': ['bed', 'bedframe', 'bed frame', '床', '床架'],
  '櫃子': ['cabinet', 'cupboard', 'wardrobe', 'closet', '櫃', '衣櫃', '收納櫃'],
  '架子': ['shelf', 'rack', 'shelving', 'bookcase', '架', '書架', '置物架'],
  '茶几': ['coffee table', 'tea table', 'side table', '茶几', '邊桌'],
  '餐桌': ['dining table', 'dinner table', '餐桌', '飯桌'],
  '電視櫃': ['tv stand', 'tv cabinet', 'media console', '電視櫃', '視聽櫃'],
  '收納': ['storage', 'organizer', 'container', '收納', '儲物']
};

// 空間標籤
const SPACE_RULES = {
  '臥室用': ['bedroom', 'bed', 'sleep', '臥室', '床'],
  '廚房用': ['kitchen', 'dining', '廚房', '餐廳'],
  '客廳用': ['living room', 'sofa', 'couch', '客廳', '沙發'],
  '辦公用': ['office', 'desk', 'work', '辦公', '書桌']
};

// 家電用途標籤
const APPLIANCE_RULES = {
  '涼感': ['cooling', 'fan', 'air conditioner', '涼', '風扇', '冷氣'],
  '取暖': ['heating', 'heater', 'warm', '暖', '加熱'],
  '淨化': ['purifier', 'filter', 'clean air', '淨化', '過濾'],
  '清潔': ['vacuum', 'cleaner', 'cleaning', '吸塵', '清潔']
};

/**
 * 檢測風格標籤
 * @param {string} title - 商品標題
 * @param {string} desc - 商品描述
 * @returns {string[]} - 風格標籤陣列（前2-3個）
 */
export function detectStyleTags(title = '', desc = '') {
  const text = `${title} ${desc}`.toLowerCase();
  const matches = [];

  STYLE_RULES.forEach(rule => {
    let hitCount = 0;
    rule.keywords.forEach(keyword => {
      if (text.includes(keyword.toLowerCase())) {
        hitCount++;
      }
    });

    if (hitCount > 0) {
      matches.push({
        tags: rule.tags,
        score: hitCount * rule.priority
      });
    }
  });

  // 按分數排序，取前面的標籤
  matches.sort((a, b) => b.score - a.score);
  
  const result = [];
  matches.slice(0, 2).forEach(match => {
    result.push(...match.tags.slice(0, 2));
  });

  return [...new Set(result)].slice(0, 3);
}

/**
 * 檢測價格帶標籤
 * @param {number} price - 價格（TWD）
 * @param {string} currency - 幣別
 * @returns {string} - 價格帶標籤
 */
export function detectPriceTag(price, currency = 'TWD') {
  // 若非 TWD，可以做匯率轉換（簡化版直接使用）
  const priceValue = parseFloat(price) || 0;

  if (priceValue < 999) return '平價';
  if (priceValue < 5000) return '中價';
  if (priceValue < 15000) return '高價';
  return '頂級';
}

/**
 * 檢測品質標籤
 * @param {number} rating - 評分
 * @param {number} reviews - 評論數
 * @param {number} sold - 銷售量
 * @returns {string} - 品質標籤
 */
export function detectQualityTag(rating = 0, reviews = 0, sold = 0) {
  if (rating >= 4.7 && reviews > 100) return '熱銷高評';
  if (rating >= 4.5 && reviews > 50) return '高評價';
  if (rating >= 4.0 && sold > 100) return '穩定銷售';
  if (sold < 10 || rating === 0) return '新上架';
  if (rating < 3.8) return '需檢查';
  return '一般';
}

/**
 * 檢測家具種類標籤
 * @param {string} title - 商品標題
 * @param {string} desc - 商品描述
 * @returns {string[]} - 家具種類標籤陣列
 */
export function detectFurnitureTypes(title = '', desc = '') {
  const text = `${title} ${desc}`.toLowerCase();
  const tags = [];

  Object.entries(FURNITURE_TYPE_RULES).forEach(([tag, keywords]) => {
    if (keywords.some(kw => text.includes(kw.toLowerCase()))) {
      tags.push(tag);
    }
  });

  return [...new Set(tags)];
}

/**
 * 檢測材質標籤
 * @param {string} title - 商品標題
 * @param {string} desc - 商品描述
 * @returns {string[]} - 材質標籤陣列
 */
export function detectMaterials(title = '', desc = '') {
  const text = `${title} ${desc}`.toLowerCase();
  const tags = [];

  Object.entries(MATERIAL_RULES).forEach(([tag, keywords]) => {
    if (keywords.some(kw => text.includes(kw.toLowerCase()))) {
      tags.push(tag);
    }
  });

  return [...new Set(tags)];
}

/**
 * 檢測功能標籤（空間、家電用途）
 * @param {string} title - 商品標題
 * @param {string} desc - 商品描述
 * @returns {string[]} - 功能標籤陣列
 */
export function detectFunctionalTags(title = '', desc = '') {
  const text = `${title} ${desc}`.toLowerCase();
  const tags = [];

  // 空間標籤
  Object.entries(SPACE_RULES).forEach(([tag, keywords]) => {
    if (keywords.some(kw => text.includes(kw.toLowerCase()))) {
      tags.push(tag);
    }
  });

  // 家電用途標籤
  Object.entries(APPLIANCE_RULES).forEach(([tag, keywords]) => {
    if (keywords.some(kw => text.includes(kw.toLowerCase()))) {
      tags.push(tag);
    }
  });

  return [...new Set(tags)];
}

/**
 * 綜合標籤生成（主函數）
 * @param {object} product - 商品物件
 * @returns {string[]} - 所有標籤陣列
 */
export function generateTags(product) {
  const { title = '', price = 0, currency = 'TWD', rating = 0, reviews = 0, sold = 0 } = product;
  const desc = product.description || product.desc || '';

  const furnitureTypes = detectFurnitureTypes(title, desc);   // 家具種類
  const materials = detectMaterials(title, desc);             // 材質
  const styleTags = detectStyleTags(title, desc);             // 風格
  const priceTag = detectPriceTag(price, currency);           // 價格帶
  const qualityTag = detectQualityTag(rating, reviews, sold); // 品質
  const functionalTags = detectFunctionalTags(title, desc);   // 功能（空間/用途）

  // 組合順序：家具種類 -> 材質 -> 風格 -> 價格 -> 品質 -> 功能
  return [...furnitureTypes, ...materials, ...styleTags, priceTag, qualityTag, ...functionalTags];
}
