import {
  Furniture,
  FurnitureDimensions,
  RiskAssessment,
  RiskDetail,
  RiskFlag,
  RiskSeverity,
} from '@/types/furniture';

const FRAGILE_MATERIALS = ['Glass', 'Stone', '大理石', '玻璃', '陶瓷', '瓷'];
const HIGH_RETURN_CATEGORIES = ['Sofa', 'Chair', 'Bed', 'Mattress', 'Lamps'];

interface RiskInput {
  furniture: Furniture;
  dimensions?: FurnitureDimensions;
  materials: string[];
  spaces: string[];
}

const severityOrder: RiskSeverity[] = ['low', 'medium', 'high'];

const compareSeverity = (a: RiskSeverity, b: RiskSeverity) =>
  severityOrder.indexOf(a) - severityOrder.indexOf(b);

function inferSeverityFromScore(score: number): RiskSeverity {
  if (score >= 0.75) return 'high';
  if (score >= 0.45) return 'medium';
  return 'low';
}

export function evaluateRisk(input: RiskInput): RiskAssessment {
  const flags = new Set<RiskFlag>();
  const details: RiskDetail[] = [];
  let logisticScore = 0;

  const upsertDetail = (flag: RiskFlag, severity: RiskSeverity, note: string) => {
    flags.add(flag);
    const existingIndex = details.findIndex((detail) => detail.flag === flag);
    if (existingIndex >= 0) {
      if (compareSeverity(severity, details[existingIndex].severity) > 0) {
        details[existingIndex] = { flag, severity, note };
      }
    } else {
      details.push({ flag, severity, note });
    }
  };

  if (input.materials.some((material) => FRAGILE_MATERIALS.includes(material))) {
    upsertDetail('fragile', 'medium', '材質含玻璃/石材，需加強包裝與緩衝。');
  }

  if (input.furniture.rating < 4.3 || HIGH_RETURN_CATEGORIES.includes(input.furniture.category)) {
    const severity: RiskSeverity = input.furniture.rating < 4 ? 'high' : 'medium';
    const note =
      input.furniture.rating < 4.3
        ? '平均評分偏低，請加強客服與品檢以降低退貨。'
        : '該品類歷史退貨率較高，建議加強出貨檢查。';
    upsertDetail('highReturnRate', severity, note);
  }

  const width = input.dimensions?.width ?? 0;
  const depth = input.dimensions?.depth ?? 0;
  const height = input.dimensions?.height ?? 0;
  const oversized =
    width > 200 ||
    depth > 90 ||
    height > 210 ||
    [width, depth, height].filter((value) => value > 150).length >= 2;

  if (oversized) {
    logisticScore = Math.min(1, (width + depth + height) / 600);
    const severity = width > 220 || height > 230 ? 'high' : 'medium';
    upsertDetail('logistics', severity, '尺寸超過標準，預估需大件物流或雙人配送。');
  } else if (input.materials.includes('Stone') || input.materials.includes('Wood')) {
    logisticScore = 0.35;
  }

  return {
    flags: Array.from(flags),
    details,
    logisticScore: logisticScore || undefined,
    summary:
      details.length > 0
        ? details.map((detail) => detail.note).join('；')
        : '未偵測到顯著風險。',
  };
}
