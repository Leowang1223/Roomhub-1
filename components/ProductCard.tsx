'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Furniture } from '@/types/furniture';
import { formatPrice } from '@/lib/formatPrice';

interface ProductCardProps {
  furniture: Furniture;
}

export default function ProductCard({ furniture }: ProductCardProps) {
  const discountedPrice = furniture.discount
    ? furniture.price * (1 - furniture.discount / 100)
    : furniture.price;
  const currency = furniture.currency ?? 'USD';

  return (
    <Link href={`/product/${furniture.id}`}>
      <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1">
        {/* Product Image */}
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          <Image
            src={furniture.imageUrl}
            alt={furniture.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Exclusive Badge */}
          {furniture.isExclusive && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wide shadow-lg">
              EXCLUSIVE
            </div>
          )}

          {/* Discount Badge */}
          {furniture.discount && (
            <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              -{furniture.discount}%
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-5">
          {/* Price */}
          <div className="mb-2">
            {furniture.discount ? (
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">
                  {formatPrice(discountedPrice, currency)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(furniture.price, currency)}
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold text-gray-900">
                {formatPrice(furniture.price, currency)}
              </span>
            )}
          </div>

          {/* Product Name */}
          <h3 className="text-sm font-medium text-gray-700 mb-2 line-clamp-2 min-h-[40px]">
            {furniture.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1">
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
            <span className="ml-1 text-sm text-gray-600 font-medium">
              {furniture.rating}
            </span>
          </div>

          {(furniture.insights?.styles?.length || furniture.insights?.materials?.length) && (
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-600">
              {furniture.insights?.styles?.slice(0, 1).map((style) => (
                <span
                  key={style}
                  className="bg-gray-100 px-2 py-1 rounded-full border border-gray-200"
                >
                  {style} style
                </span>
              ))}
              {furniture.insights?.materials?.slice(0, 1).map((material) => (
                <span
                  key={material}
                  className="bg-gray-100 px-2 py-1 rounded-full border border-gray-200"
                >
                  {material}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
