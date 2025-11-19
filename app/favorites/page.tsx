'use client';

import { useFavorites } from '@/contexts/FavoritesContext';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/formatPrice';

export default function FavoritesPage() {
  const { favorites, removeFromFavorites } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Favorites</h1>
          <p className="text-gray-600">
            You have {favorites.length} {favorites.length === 1 ? 'item' : 'items'} in your favorites
          </p>
        </div>

        {/* Favorites List */}
        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <svg
              className="w-24 h-24 mx-auto text-gray-300 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Favorites Yet</h2>
            <p className="text-gray-600 mb-6">Start exploring and add items to your favorites!</p>
            <Link
              href="/"
              className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {favorites.map((item) => {
              const furniture = item.furniture;
              const discountedPrice = furniture.discount
                ? furniture.price * (1 - furniture.discount / 100)
                : furniture.price;
              const currency = furniture.currency ?? 'USD';
              const formattedPrice = formatPrice(furniture.price, currency);
              const formattedDiscounted = formatPrice(discountedPrice, currency);

              return (
                <div
                  key={furniture.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
                    {/* Product Image */}
                    <div className="relative aspect-square md:col-span-1 bg-gray-100 rounded-lg overflow-hidden">
                      <Link href={`/product/${furniture.id}`}>
                        <Image
                          src={furniture.imageUrl}
                          alt={furniture.name}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </Link>
                      {furniture.discount && (
                        <div className="absolute top-2 left-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                          -{furniture.discount}% OFF
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="md:col-span-2 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <Link
                              href={`/product/${furniture.id}`}
                              className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors"
                            >
                              {furniture.name}
                            </Link>
                            <div className="inline-block ml-3 px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full">
                              {furniture.category}
                            </div>
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, index) => (
                              <svg
                                key={index}
                                className={`w-4 h-4 ${
                                  index < Math.floor(furniture.rating)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-gray-600 text-sm font-medium">
                            {furniture.rating} out of 5
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-600 mb-4 line-clamp-2">{furniture.description}</p>

                        {/* Price */}
                        <div className="mb-4">
                          {furniture.discount ? (
                            <div className="flex items-baseline gap-2">
                              <span className="text-3xl font-bold text-gray-900">
                                {formattedDiscounted}
                              </span>
                              <span className="text-lg text-gray-400 line-through">
                                {formattedPrice}
                              </span>
                              <span className="text-sm text-red-600 font-semibold">
                                Save {furniture.discount}%
                              </span>
                            </div>
                          ) : (
                            <span className="text-3xl font-bold text-gray-900">
                              {formattedPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        <a
                          href={furniture.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-gray-900 text-white text-center py-3 px-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                        >
                          前往官方頁面
                        </a>
                        <Link
                          href={`/product/${furniture.id}`}
                          className="flex-1 bg-white border-2 border-gray-300 text-gray-700 text-center py-3 px-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => removeFromFavorites(furniture.id)}
                          className="bg-red-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
