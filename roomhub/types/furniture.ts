export interface Furniture {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  imageUrl: string;
  images?: string[]; // 多張圖片用於詳情頁輪播
  description: string;
  features?: string[];
  officialUrl: string;
  isExclusive?: boolean;
  discount?: number; // 折扣百分比
}

// 收藏項目類型
export interface FavoriteItem {
  furniture: Furniture;
  addedAt: Date;
}
