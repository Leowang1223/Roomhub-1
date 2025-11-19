export type RiskFlag = 'fragile' | 'highReturnRate' | 'logistics';
export type RiskSeverity = 'low' | 'medium' | 'high';

export interface FurnitureDimensions {
  width?: number;
  depth?: number;
  height?: number;
  unit: 'cm' | 'mm' | 'in';
  note?: string;
}

export interface RiskDetail {
  flag: RiskFlag;
  note: string;
  severity: RiskSeverity;
}

export interface RiskAssessment {
  flags: RiskFlag[];
  details: RiskDetail[];
  logisticScore?: number;
  summary?: string;
}

export interface ProductRecommendation {
  id: string;
  name: string;
  price: number;
  currency?: string;
  imageUrl: string;
  sourceName?: string;
  reason: string;
  matchScore: number;
  styleOverlap?: string[];
  materialOverlap?: string[];
  priceDifference?: number;
}

export interface FurnitureInsights {
  dimensions?: FurnitureDimensions;
  materials: string[];
  styles: string[];
  spaces: string[];
  risk: RiskAssessment;
}

export interface FurnitureSourceMeta {
  id: string;
  name: string;
  externalId?: string;
  url?: string;
}

export interface Furniture {
  id: string;
  name: string;
  category: string;
  price: number;
  currency?: string;
  rating: number;
  imageUrl: string;
  images?: string[];
  description: string;
  features?: string[];
  officialUrl: string;
  isExclusive?: boolean;
  discount?: number;
  source?: FurnitureSourceMeta;
  insights?: FurnitureInsights;
  recommendations?: ProductRecommendation[];
}

export interface FavoriteItem {
  furniture: Furniture;
  addedAt: Date;
}
