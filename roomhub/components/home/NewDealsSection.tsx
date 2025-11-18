import ProductCard from '@/components/ProductCard';
import { Furniture } from '@/types/furniture';

interface NewDealsSectionProps {
  items: Furniture[];
}

export function NewDealsSection({ items }: NewDealsSectionProps) {
  return (
    <section className="mb-20">
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">New Deals</h2>
        <button className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
          View All ??
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((furniture) => (
          <ProductCard key={furniture.id} furniture={furniture} />
        ))}
      </div>
    </section>
  );
}
