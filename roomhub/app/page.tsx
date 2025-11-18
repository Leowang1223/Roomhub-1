'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CategoryNav from '@/components/CategoryNav';
import { Furniture } from '@/types/furniture';
import {
  CategoryResultsSection,
  GreatValueDealsSection,
  HeroSection,
  HomeFooter,
  HomeLoadingState,
  NewDealsSection,
} from '@/components/home';

export default function Home() {
  const [furnitureList, setFurnitureList] = useState<Furniture[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  // Load furniture data
  useEffect(() => {
    fetch('/furniture.json')
      .then((res) => res.json())
      .then((data) => {
        setFurnitureList(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load furniture data:', error);
        setLoading(false);
      });
  }, []);

  // Filter furniture by category
  const filteredFurniture =
    selectedCategory === 'All'
      ? furnitureList
      : furnitureList.filter((item) => item.category === selectedCategory);

  // Get featured products (with discount >= 50%)
  const greatValueDeals = furnitureList.filter(
    (item) => item.discount && item.discount >= 50
  );

  // Get new deals (first 8 items)
  const newDeals = furnitureList.slice(0, 8);

  if (loading) {
    return <HomeLoadingState />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <Navbar />
      <CategoryNav
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <HeroSection />
        <NewDealsSection items={newDeals} />
        <GreatValueDealsSection items={greatValueDeals} />
        <CategoryResultsSection
          selectedCategory={selectedCategory}
          items={filteredFurniture}
        />
      </main>

      <HomeFooter />
    </div>
  );
}
