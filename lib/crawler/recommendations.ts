import { Furniture, ProductRecommendation } from '@/types/furniture';
import { formatPrice } from '@/lib/formatPrice';

interface RecommendationContext {
  candidate: Furniture;
  styleOverlap: string[];
  materialOverlap: string[];
  priceDifference: number;
  score: number;
}

const MIN_SCORE = 1.5;

function buildReason(entry: RecommendationContext, currency = 'USD') {
  const reasons: string[] = [];

  if (entry.priceDifference < 0) {
    reasons.push(`便宜 ${formatPrice(Math.abs(entry.priceDifference), currency)}。`);
  } else if (entry.priceDifference >= 0 && entry.priceDifference < entry.candidate.price * 0.15) {
    reasons.push('價格接近，調整預算即可上架。');
  }

  if (entry.materialOverlap.length > 0) {
    reasons.push(`材質相近：${entry.materialOverlap.join('、')}。`);
  }

  if (entry.styleOverlap.length > 0) {
    reasons.push(`延續 ${entry.styleOverlap.join('、')} 風格。`);
  }

  if (entry.candidate.rating >= 4.5) {
    reasons.push('評分較高，品質穩定。');
  }

  if (reasons.length === 0) {
    reasons.push('相同品類且庫存穩定。');
  }

  return reasons.join(' ');
}

function buildRecommendationList(source: Furniture, catalog: Furniture[]) {
  const styles = new Set(source.insights?.styles ?? []);
  const materials = new Set(source.insights?.materials ?? []);
  const priceTolerance = Math.max(150, source.price * 0.35);

  const candidates: RecommendationContext[] = catalog
    .filter((candidate) => {
      if (candidate.id === source.id) return false;
      if (candidate.category !== source.category) return false;
      if (candidate.rating < 4) return false;
      const priceDifference = candidate.price - source.price;
      if (priceDifference > priceTolerance) return false;
      return true;
    })
    .map((candidate) => {
      const candidateStyles = new Set(candidate.insights?.styles ?? []);
      const candidateMaterials = new Set(candidate.insights?.materials ?? []);
      const styleOverlap = Array.from(candidateStyles).filter((style) => styles.has(style));
      const materialOverlap = Array.from(candidateMaterials).filter((material) => materials.has(material));
      const priceDifference = candidate.price - source.price;
      const riskPenalty =
        (candidate.insights?.risk?.flags?.includes('fragile') ? 0.5 : 0) +
        (candidate.insights?.risk?.flags?.includes('logistics') ? 0.5 : 0);

      const score =
        styleOverlap.length * 2 +
        materialOverlap.length +
        (priceDifference < 0 ? 2 : 0) +
        (candidate.rating >= source.rating ? 0.5 : 0) -
        riskPenalty;

      return {
        candidate,
        styleOverlap,
        materialOverlap,
        priceDifference,
        score,
      };
    })
    .filter((entry) => entry.score >= MIN_SCORE);

  candidates.sort((a, b) => b.score - a.score);

  return candidates.slice(0, 3).map<ProductRecommendation>((entry) => ({
    id: entry.candidate.id,
    name: entry.candidate.name,
    price: entry.candidate.price,
    currency: entry.candidate.currency,
    imageUrl: entry.candidate.imageUrl,
    sourceName: entry.candidate.source?.name,
    reason: buildReason(entry, entry.candidate.currency),
    matchScore: Number(entry.score.toFixed(2)),
    styleOverlap: entry.styleOverlap,
    materialOverlap: entry.materialOverlap,
    priceDifference: entry.priceDifference,
  }));
}

export function attachRecommendations(catalog: Furniture[]) {
  return catalog.map((item) => ({
    ...item,
    recommendations: buildRecommendationList(item, catalog),
  }));
}
