import fs from 'fs/promises';
import path from 'path';
import { Furniture } from '@/types/furniture';
import { extractDimensions, detectMaterials, classifyStyles, classifySpaces } from './tagging';
import { evaluateRisk } from './risk';
import { attachRecommendations } from './recommendations';

interface LegacyFurnitureRecord {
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

interface FixtureProduct {
  id: string;
  title: string;
  price: number;
  currency?: string;
  category: string;
  url: string;
  images: string[];
  description: string;
  materials?: string;
  dimensions?: string;
  rating?: number;
  features?: string[];
  discount?: number;
}

interface DummyProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  brand?: string;
  discountPercentage?: number;
  tags?: string[];
  dimensions?: {
    width?: number;
    height?: number;
    depth?: number;
  };
  images: string[];
}

export interface SourceStatus {
  id: string;
  label: string;
  type: 'legacy' | 'fixture' | 'remote';
  lastRun: number;
  success: boolean;
  itemCount: number;
  error?: string;
}

interface SourceDefinition {
  id: string;
  label: string;
  type: 'legacy' | 'fixture' | 'remote';
  loader: () => Promise<Furniture[]>;
}

async function readJsonFile<T>(filePath: string) {
  const buffer = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(buffer) as T;
}

const categoryMap: Record<string, string> = {
  sofa: 'Sofa',
  sofas: 'Sofa',
  couch: 'Sofa',
  chair: 'Chair',
  chairs: 'Chair',
  dining: 'Table',
  table: 'Table',
  tables: 'Table',
  bed: 'Bed',
  beds: 'Bed',
  lamp: 'Lamps',
  light: 'Lamps',
  storage: 'Dressers',
  dresser: 'Dressers',
  speaker: 'Speakers',
};

function resolveCategory(category: string, tags: string[] = []) {
  const normalized = category.toLowerCase();
  if (categoryMap[normalized]) {
    return categoryMap[normalized];
  }

  for (const tag of tags) {
    const normalizedTag = tag.toLowerCase();
    if (categoryMap[normalizedTag]) {
      return categoryMap[normalizedTag];
    }
  }

  return 'Others';
}

function convertLegacyRecord(record: LegacyFurnitureRecord): Furniture {
  return {
    ...record,
    id: `roomhub:${record.id}`,
    currency: 'USD',
    source: {
      id: 'roomhub',
      name: 'RoomHub Legacy Catalog',
      externalId: record.id.toString(),
      url: record.officialUrl,
    },
  };
}

function normalizeFixtureRecord(record: FixtureProduct, sourceId: string, label: string): Furniture {
  return {
    id: `${sourceId}:${record.id}`,
    name: record.title,
    category: record.category,
    price: record.price,
    currency: record.currency ?? 'USD',
    rating: record.rating ?? 4.5,
    imageUrl: record.images[0],
    images: record.images,
    description: [record.description, record.dimensions].filter(Boolean).join(' '),
    features: [...(record.features ?? []), record.materials].filter(Boolean),
    officialUrl: record.url,
    source: {
      id: sourceId,
      name: label,
      externalId: record.id,
      url: record.url,
    },
    discount: record.discount,
  };
}

function normalizeDummyProduct(product: DummyProduct, sourceId: string, label: string): Furniture {
  const dimensionsText = product.dimensions
    ? `尺寸 ${product.dimensions.width ?? '-'}x${product.dimensions.depth ?? '-'}x${product.dimensions.height ?? '-'} cm`
    : undefined;

  return {
    id: `${sourceId}:${product.id}`,
    name: product.title,
    category: resolveCategory(product.category, product.tags),
    price: product.price,
    currency: 'USD',
    rating: product.rating ?? 4.4,
    imageUrl: product.images?.[0],
    images: product.images,
    description: [product.description, dimensionsText].filter(Boolean).join(' '),
    features: [product.brand, ...(product.tags ?? [])].filter(Boolean),
    officialUrl: `https://dummyjson.com/products/${product.id}`,
    discount: product.discountPercentage ? Math.round(product.discountPercentage) : undefined,
    source: {
      id: sourceId,
      name: label,
      externalId: product.id.toString(),
      url: `https://dummyjson.com/products/${product.id}`,
    },
  };
}

function enrichFurniture(record: Furniture) {
  const dimensions = extractDimensions([record.description, record.features?.join(', ')]);
  const materials = detectMaterials([record.description, record.features?.join(' ')]);
  const styles = classifyStyles([record.description, record.name], record.category);
  const spaces = classifySpaces(record.category, [record.description]);
  const risk = evaluateRisk({
    furniture: record,
    materials,
    dimensions,
    spaces,
  });

  return {
    ...record,
    insights: {
      dimensions,
      materials,
      styles,
      spaces,
      risk,
    },
  };
}

const createLegacyLoader = (filePath: string) => async () => {
  const raw = await readJsonFile<LegacyFurnitureRecord[]>(filePath);
  return raw.map((record) => convertLegacyRecord(record));
};

const createFixtureLoader = (sourceId: string, label: string, filePath: string) => async () => {
  const raw = await readJsonFile<FixtureProduct[]>(filePath);
  return raw.map((record) => normalizeFixtureRecord(record, sourceId, label));
};

const createDummyLoader = (sourceId: string, label: string, limit = 12) => async () => {
  const response = await fetch('https://dummyjson.com/products/category/furniture?limit=100');
  if (!response.ok) {
    throw new Error(`Failed to fetch remote furniture (${response.status})`);
  }
  const payload = (await response.json()) as { products: DummyProduct[] };
  const selected = payload.products.slice(0, limit);
  return selected.map((product) => normalizeDummyProduct(product, sourceId, label));
};

const SOURCE_CONFIGS: SourceDefinition[] = [
  {
    id: 'roomhub',
    label: 'RoomHub Legacy Catalog',
    type: 'legacy',
    loader: createLegacyLoader(path.join(process.cwd(), 'public', 'furniture.json')),
  },
  {
    id: 'ikea-fixture',
    label: 'IKEA Fixture Dataset',
    type: 'fixture',
    loader: createFixtureLoader('ikea-fixture', 'IKEA Fixture Dataset', path.join(process.cwd(), 'data', 'crawler', 'sources', 'ikea.json')),
  },
  {
    id: 'shopee-fixture',
    label: 'Shopee Fixture Dataset',
    type: 'fixture',
    loader: createFixtureLoader('shopee-fixture', 'Shopee Fixture Dataset', path.join(process.cwd(), 'data', 'crawler', 'sources', 'shopee.json')),
  },
  {
    id: 'amazon-fixture',
    label: 'Amazon Fixture Dataset',
    type: 'fixture',
    loader: createFixtureLoader('amazon-fixture', 'Amazon Fixture Dataset', path.join(process.cwd(), 'data', 'crawler', 'sources', 'amazon.json')),
  },
  {
    id: 'global-api',
    label: 'Global Furniture API (Live)',
    type: 'remote',
    loader: createDummyLoader('global-api', 'Global Furniture API (Live)'),
  },
];

async function runSource(source: SourceDefinition) {
  const startedAt = Date.now();
  try {
    const records = await source.loader();
    const enriched = records.map((record) => enrichFurniture(record));
    return {
      items: enriched,
      status: {
        id: source.id,
        label: source.label,
        type: source.type,
        lastRun: startedAt,
        success: true,
        itemCount: enriched.length,
      } satisfies SourceStatus,
    };
  } catch (error) {
    console.error(`Failed to load ${source.label}:`, error);
    return {
      items: [] as Furniture[],
      status: {
        id: source.id,
        label: source.label,
        type: source.type,
        lastRun: startedAt,
        success: false,
        itemCount: 0,
        error: error instanceof Error ? error.message : 'Unknown error',
      } satisfies SourceStatus,
    };
  }
}

async function buildCatalog() {
  const results = await Promise.all(SOURCE_CONFIGS.map((source) => runSource(source)));
  const flattened = results.flatMap((result) => result.items);
  const sorted = flattened.sort((a, b) => b.rating - a.rating);
  const withRecommendations = attachRecommendations(sorted);
  const statuses = results.map((result) => result.status);
  return { data: withRecommendations, statuses };
}

const CACHE_TTL = 1000 * 60 * 30;
let cachedCatalog: { data: Furniture[]; timestamp: number; statuses: SourceStatus[] } | null = null;

export async function getFurnitureCatalog(forceRefresh = false) {
  if (
    !cachedCatalog ||
    forceRefresh ||
    Date.now() - cachedCatalog.timestamp > CACHE_TTL
  ) {
    const { data, statuses } = await buildCatalog();
    cachedCatalog = {
      data,
      statuses,
      timestamp: Date.now(),
    };
  }

  return cachedCatalog;
}

export async function getFurnitureById(id: string) {
  const catalog = await getFurnitureCatalog();
  return catalog?.data.find((item) => item.id === id);
}
