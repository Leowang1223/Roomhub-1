import type { Product, ProductImage, Vendor } from '@prisma/client';
import type { Furniture } from '@/types/furniture';

type ProductWithRelations = Product & {
  vendor: Vendor;
  images: ProductImage[];
};

const defaultImage = '/placeholder.png';

export function toFurniture(product: ProductWithRelations): Furniture {
  const gallery =
    product.images.length > 0
      ? product.images.sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id).map((img) => img.url)
      : safeParseImageArray(product.imagesJson) ?? [product.mainImageUrl || defaultImage];

  const primaryImage = gallery[0] ?? defaultImage;

  const priceValue = product.price / 100;

  return {
    id: product.id.toString(),
    name: product.title,
    category: product.category,
    price: priceValue,
    currency: product.currency,
    imageUrl: primaryImage,
    images: gallery,
    description: product.description ?? '',
    features: [],
    officialUrl: product.officialUrl ?? product.vendor.website ?? product.source ?? '',
    rating: product.rating ?? 4.5,
    discount: null,
    isExclusive: false,
    source: {
      id: product.vendor.id.toString(),
      name: product.vendor.name,
      externalId: product.externalId ?? undefined,
      url: product.vendor.website ?? undefined,
    },
    insights: {
      dimensions: buildDimensions(product),
      materials: product.material ? [product.material] : [],
      styles: product.styleTags ?? [],
      spaces: [],
      risk: {
        flags: computeRiskFlags(product),
        details: [],
        logisticScore: product.shippingRisk ? (product.shippingRisk / 100) : undefined,
        summary: undefined,
      },
    },
    recommendations: [],
  };
}

function safeParseImageArray(value: string | null): string[] | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter((item) => typeof item === 'string');
    }
    return null;
  } catch {
    return null;
  }
}

function buildDimensions(product: Product): Furniture['insights']['dimensions'] {
  if (!product.widthCm && !product.depthCm && !product.heightCm) {
    return undefined;
  }
  return {
    width: product.widthCm ?? undefined,
    depth: product.depthCm ?? undefined,
    height: product.heightCm ?? undefined,
    unit: 'cm',
  };
}

function computeRiskFlags(product: Product) {
  const flags: Array<'fragile' | 'highReturnRate' | 'logistics'> = [];

  if (product.material && /glass|玻璃|石|marble/i.test(product.material)) {
    flags.push('fragile');
  }

  if ((product.rating ?? 4.5) < 4.2) {
    flags.push('highReturnRate');
  }

  if ((product.widthCm ?? 0) > 220 || (product.heightCm ?? 0) > 210) {
    flags.push('logistics');
  }

  return flags;
}
