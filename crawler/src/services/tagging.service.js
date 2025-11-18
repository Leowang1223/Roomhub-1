/**
 * 標籤服務 - 封裝標籤生成邏輯
 */
import { config } from '../config/index.js';

// 風格標籤規則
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

// 材質標籤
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

export class TaggingService {
  /**
   * 生成所有標籤
   */
  generateTags(product) {
    const { title = '', price = 0, currency = 'TWD', rating = 0, reviews = 0, sold = 0 } = product;
    const desc = product.description || product.desc || '';

    const furnitureTypes = this.detectFurnitureTypes(title, desc);
    const materials = this.detectMaterials(title, desc);
    const styleTags = this.detectStyleTags(title, desc);
    const priceTag = this.detectPriceTag(price, currency);
    const qualityTag = this.detectQualityTag(rating, reviews, sold);
    const functionalTags = this.detectFunctionalTags(title, desc);

    return [...furnitureTypes, ...materials, ...styleTags, priceTag, qualityTag, ...functionalTags];
  }

  /**
   * 檢測家具種類
   */
  detectFurnitureTypes(title = '', desc = '') {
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
   * 檢測材質
   */
  detectMaterials(title = '', desc = '') {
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
   * 檢測風格
   */
  detectStyleTags(title = '', desc = '') {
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

    matches.sort((a, b) => b.score - a.score);
    
    const result = [];
    matches.slice(0, 2).forEach(match => {
      result.push(...match.tags.slice(0, 2));
    });

    return [...new Set(result)].slice(0, config.tagging.maxStyleTags);
  }

  /**
   * 檢測價格標籤
   */
  detectPriceTag(price, currency = 'TWD') {
    const priceValue = parseFloat(price) || 0;
    const ranges = config.tagging.priceRanges;

    if (priceValue < ranges.low) return '平價';
    if (priceValue < ranges.mid) return '中價';
    if (priceValue < ranges.high) return '高價';
    return '頂級';
  }

  /**
   * 檢測品質標籤
   */
  detectQualityTag(rating = 0, reviews = 0, sold = 0) {
    if (rating >= 4.7 && reviews > 100) return '熱銷高評';
    if (rating >= 4.5 && reviews > 50) return '高評價';
    if (rating >= 4.0 && sold > 100) return '穩定銷售';
    if (sold < 10 || rating === 0) return '新上架';
    if (rating < 3.8) return '需檢查';
    return '一般';
  }

  /**
   * 檢測功能標籤
   */
  detectFunctionalTags(title = '', desc = '') {
    const text = `${title} ${desc}`.toLowerCase();
    const tags = [];

    Object.entries(SPACE_RULES).forEach(([tag, keywords]) => {
      if (keywords.some(kw => text.includes(kw.toLowerCase()))) {
        tags.push(tag);
      }
    });

    return [...new Set(tags)];
  }
}

// 匯出單例實例
export const taggingService = new TaggingService();
