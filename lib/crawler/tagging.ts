import { FurnitureDimensions } from '@/types/furniture';

const MATERIAL_KEYWORDS: Record<string, string[]> = {
  Wood: ['wood', 'oak', 'walnut', 'pine', 'ash', 'acacia', 'birch', 'mahogany', '實木', '木質', '胡桃', '竹', 'bamboo'],
  Metal: ['metal', 'steel', 'iron', 'aluminum', 'alloy', '金屬', '鋼', '鐵', '鋁'],
  Fabric: ['fabric', 'linen', 'cotton', 'velvet', 'polyester', '布', '織物', '絨', '亞麻', '布面'],
  Glass: ['glass', 'mirror', 'tempered', '玻璃'],
  Stone: ['marble', 'stone', 'granite', '石材', '大理石', '岩板'],
  Leather: ['leather', '皮革', '真皮', '仿皮'],
  Rattan: ['rattan', 'wicker', '藤', '編織'],
  Plastic: ['plastic', 'abs', 'pp', '塑膠', '樹脂'],
};

const STYLE_KEYWORDS: Record<string, string[]> = {
  Nordic: ['nordic', 'scandinavian', '北歐'],
  Japanese: ['japanese', 'zen', '和風', '日式'],
  Minimal: ['minimal', 'minimalist', '極簡', 'clean-lined'],
  Industrial: ['industrial', '工業'],
  Modern: ['modern', '當代', 'contemporary'],
  Classic: ['classic', 'traditional', '古典', '新古典'],
  Bohemian: ['boho', 'bohemian', '民族', '藤編'],
  Rustic: ['rustic', 'country', '鄉村'],
};

const SPACE_BY_CATEGORY: Record<string, string[]> = {
  Sofa: ['Living Room'],
  Chair: ['Living Room', 'Study'],
  Bed: ['Bedroom'],
  Dressers: ['Bedroom', 'Living Room'],
  Table: ['Dining Room', 'Study'],
  Lamps: ['Living Room', 'Bedroom'],
  Speakers: ['Living Room'],
  Others: ['Living Room'],
};

const SPACE_KEYWORDS: { space: string; keywords: string[] }[] = [
  { space: 'Living Room', keywords: ['living', '客廳', '沙發'] },
  { space: 'Bedroom', keywords: ['bedroom', '臥室', '床'] },
  { space: 'Dining Room', keywords: ['dining', '餐桌', '餐廳'] },
  { space: 'Study', keywords: ['study', '書房', 'desk', '工作桌'] },
  { space: 'Entryway', keywords: ['entry', '玄關'] },
  { space: 'Outdoor', keywords: ['outdoor', '陽台', '庭院'] },
];

function normalizeUnit(unit?: string) {
  if (!unit) return 'cm';
  if (unit.includes('mm') || unit.includes('毫米')) return 'mm';
  if (unit.includes('in') || unit.includes('"') || unit.includes('吋')) return 'in';
  if (unit.includes('公分') || unit.includes('cm')) return 'cm';
  return 'cm';
}

function convertToCm(value: number, unit: string) {
  if (unit === 'mm') {
    return value / 10;
  }
  if (unit === 'in') {
    return value * 2.54;
  }
  return value;
}

export function extractDimensions(textParts: (string | undefined)[]): FurnitureDimensions | undefined {
  const text = textParts.filter(Boolean).join(' | ').toLowerCase();
  if (!text) {
    return undefined;
  }

  const dimensions: FurnitureDimensions = {
    unit: 'cm',
  };
  let found = false;

  const pattern =
    /(width|depth|height|length|seat width|seat depth|seat height|寬|深|高|長)[^0-9]{0,12}(\d+(?:\.\d+)?)[ ]?(cm|公分|毫米|mm|吋|in|inch|")?/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    const label = match[1]?.toLowerCase() ?? '';
    const value = parseFloat(match[2]);
    const unit = normalizeUnit(match[3]?.toLowerCase());
    const converted = convertToCm(value, unit);

    if (Number.isNaN(converted)) {
      continue;
    }

    if (label.includes('width') || label.includes('寬')) {
      dimensions.width = converted;
    } else if (label.includes('depth') || label.includes('seat depth') || label.includes('深')) {
      dimensions.depth = converted;
    } else if (label.includes('height') || label.includes('seat height') || label.includes('高')) {
      dimensions.height = converted;
    } else if (label.includes('length') || label.includes('長')) {
      if (!dimensions.depth) {
        dimensions.depth = converted;
      } else if (!dimensions.width) {
        dimensions.width = converted;
      }
    }

    found = true;
  }

  const xPattern = /(\d+(?:\.\d+)?)\s*[x×＊*]\s*(\d+(?:\.\d+)?)(?:\s*[x×＊*]\s*(\d+(?:\.\d+)?))?\s*(cm|公分|mm|毫米|吋|in|inch)?/gi;
  const xMatch = xPattern.exec(text);
  if (!found && xMatch) {
    const unit = normalizeUnit(xMatch[4]?.toLowerCase());
    const first = convertToCm(parseFloat(xMatch[1]), unit);
    const second = convertToCm(parseFloat(xMatch[2]), unit);
    const third = xMatch[3] ? convertToCm(parseFloat(xMatch[3]), unit) : undefined;
    if (!Number.isNaN(first) && !Number.isNaN(second)) {
      dimensions.width = first;
      dimensions.depth = second;
      if (third && !Number.isNaN(third)) {
        dimensions.height = third;
      }
      found = true;
    }
  }

  return found ? dimensions : undefined;
}

export function detectMaterials(textParts: (string | undefined)[]) {
  const text = textParts
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  const materials = new Set<string>();

  if (!text) {
    return [];
  }

  Object.entries(MATERIAL_KEYWORDS).forEach(([label, keywords]) => {
    if (keywords.some((keyword) => text.includes(keyword.toLowerCase()))) {
      materials.add(label);
    }
  });

  return Array.from(materials);
}

export function classifyStyles(textParts: (string | undefined)[], category: string) {
  const target = `${textParts.filter(Boolean).join(' ')} ${category}`.toLowerCase();
  const styles = new Set<string>();

  Object.entries(STYLE_KEYWORDS).forEach(([style, keywords]) => {
    if (keywords.some((keyword) => target.includes(keyword.toLowerCase()))) {
      styles.add(style);
    }
  });

  if (styles.size === 0) {
    styles.add(category === 'Chair' || category === 'Table' ? 'Minimal' : 'Modern');
  }

  return Array.from(styles);
}

export function classifySpaces(category: string, textParts: (string | undefined)[]) {
  const spaces = new Set<string>(SPACE_BY_CATEGORY[category] ?? []);
  const target = textParts.filter(Boolean).join(' ').toLowerCase();

  SPACE_KEYWORDS.forEach(({ space, keywords }) => {
    if (keywords.some((keyword) => target.includes(keyword.toLowerCase()))) {
      spaces.add(space);
    }
  });

  if (spaces.size === 0) {
    spaces.add('Living Room');
  }

  return Array.from(spaces);
}
