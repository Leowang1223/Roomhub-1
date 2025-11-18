import ProductCard from '@/components/ProductCard';
import { Furniture } from '@/types/furniture';

interface GreatValueDealsSectionProps {
  items: Furniture[];
}

export function GreatValueDealsSection({ items }: GreatValueDealsSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mb-20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Great Value Deals</h2>
        <p className="text-lg text-gray-600">Find Items On Sale With 50 - 75% Off</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((furniture) => (
          <ProductCard key={furniture.id} furniture={furniture} />
        ))}
      </div>
    </section>
  );
}
