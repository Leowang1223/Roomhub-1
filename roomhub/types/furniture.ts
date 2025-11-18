export interface Furniture {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  imageUrl: string;
  images?: string[];
  description: string;
  features?: string[];
  officialUrl: string;
  isExclusive?: boolean;
  discount?: number;
}

export interface FavoriteItem {
  furniture: Furniture;
  addedAt: Date;
}
