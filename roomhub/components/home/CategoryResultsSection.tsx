import ProductCard from '@/components/ProductCard';
import { Furniture } from '@/types/furniture';

interface CategoryResultsSectionProps {
  selectedCategory: string;
  items: Furniture[];
}

export function CategoryResultsSection({
  selectedCategory,
  items,
}: CategoryResultsSectionProps) {
  if (selectedCategory === 'All') {
    return null;
  }

  return (
    <section className="mb-20">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedCategory}</h2>
        <p className="text-lg text-gray-600">{items.length} products found</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((furniture) => (
          <ProductCard key={furniture.id} furniture={furniture} />
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center py-20">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <p className="mt-4 text-gray-500 font-light">No products found in this category</p>
        </div>
      )}
    </section>
  );
}
