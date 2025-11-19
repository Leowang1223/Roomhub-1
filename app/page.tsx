'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CategoryNav from '@/components/CategoryNav';
import ProductCard from '@/components/ProductCard';
import { Furniture } from '@/types/furniture';

export default function Home() {
  const [furnitureList, setFurnitureList] = useState<Furniture[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Load furniture data
  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((payload) => {
        setFurnitureList(payload.data ?? []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load furniture data:', error);
        setLoading(false);
      });
  }, []);

  // Filter furniture by category
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchesSearch = (item: Furniture) => {
    if (!normalizedQuery) return true;
    const haystack = `${item.name} ${item.category} ${item.insights?.styles?.join(' ') ?? ''} ${item.insights?.materials?.join(' ') ?? ''} ${item.source?.name ?? ''}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const filteredByCategory =
    selectedCategory === 'All'
      ? furnitureList
      : furnitureList.filter((item) => item.category === selectedCategory);

  const filteredFurniture = filteredByCategory.filter(matchesSearch);

  // Get featured products (with discount >= 50%)
  const greatValueDeals = furnitureList.filter(
    (item) => item.discount && item.discount >= 50
  );

  // Get new deals (first 8 items)
  const newDeals = furnitureList.slice(0, 8);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
            <div className="text-gray-600 text-lg font-light">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <CategoryNav
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Discover Your Perfect Space
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore curated furniture collections and let AI design your dream
            interior
          </p>
        </div>

        {/* New Deals Section */}
        <section className="mb-20">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">New Deals</h2>
            <button className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {newDeals.map((furniture) => (
              <ProductCard key={furniture.id} furniture={furniture} />
            ))}
          </div>
        </section>

        {/* Great Value Deals Section */}
        {greatValueDeals.length > 0 && (
          <section className="mb-20">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Great Value Deals
              </h2>
              <p className="text-lg text-gray-600">
                Find Items On Sale With 50 - 75% Off
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {greatValueDeals.map((furniture) => (
                <ProductCard key={furniture.id} furniture={furniture} />
              ))}
            </div>
          </section>
        )}

        {/* All Products Section (filtered by category) */}
        {(selectedCategory !== 'All' || normalizedQuery) && (
          <section className="mb-20">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {normalizedQuery
                  ? `搜尋「${searchQuery}」`
                  : selectedCategory}
              </h2>
              <p className="text-lg text-gray-600">
                共找到 {filteredFurniture.length} 件符合條件的商品
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFurniture.map((furniture) => (
                <ProductCard key={furniture.id} furniture={furniture} />
              ))}
            </div>

            {filteredFurniture.length === 0 && (
              <div className="text-center py-20">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
                <p className="mt-4 text-gray-500 font-light">
                  尚未找到符合條件的商品，試著調整關鍵字或類別。
                </p>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 text-sm">
            <p>&copy; 2024 RoomHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}


