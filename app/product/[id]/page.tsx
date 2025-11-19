'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { Furniture } from '@/types/furniture';
import { useFavorites } from '@/contexts/FavoritesContext';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/formatPrice';

const RISK_LABELS: Record<string, string> = {
  fragile: '易碎材質',
  highReturnRate: '高退貨風險',
  logistics: '大件物流',
};

const RISK_SEVERITY_TEXT: Record<string, string> = {
  low: '低',
  medium: '中',
  high: '高',
};

export default function ProductDetail() {
  const params = useParams();
  const rawId = params?.id as string | string[] | undefined;
  const productId = (Array.isArray(rawId) ? rawId[0] : rawId) ?? '';
  const [product, setProduct] = useState<Furniture | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    if (!productId) {
      return;
    }

    let canceled = false;

    Promise.resolve().then(() => {
      if (!canceled) {
        setLoading(true);
      }
    });

    fetch(`/api/products/${productId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Product not found');
        }
        return res.json();
      })
      .then((payload) => {
        if (canceled) {
          return;
        }
        setProduct(payload.data ?? null);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to load product:', error);
        if (!canceled) {
          setProduct(null);
          setLoading(false);
        }
      });

    return () => {
      canceled = true;
    };
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
            <div className="text-gray-600 text-lg font-light">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const images = product.images || [product.imageUrl];
  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price;
  const currency = product.currency ?? 'USD';
  const formattedPrice = formatPrice(product.price, currency);
  const formattedDiscountedPrice = formatPrice(discountedPrice, currency);
  const formattedSavings = product.discount
    ? formatPrice(product.price - discountedPrice, currency)
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href="/" className="text-gray-500 hover:text-gray-900 transition-colors">
                Home
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <span className="text-gray-500">{product.category}</span>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium">{product.name}</li>
          </ol>
        </nav>

        {/* Product Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left Column - Product Info (40%) */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            {/* Product Name */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Product Category */}
            <div className="inline-block px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-full mb-4">
              {product.category}
            </div>

            {/* Source */}
            {product.source && (
              <div className="flex items-center gap-3 text-sm text-gray-600 mb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4zm0 0c-4.418 0-8 2.015-8 4.5V19h16v-2.5c0-2.485-3.582-4.5-8-4.5z"
                    />
                  </svg>
                  <span>Source: {product.source.name}</span>
                </div>
                {product.source.url && (
                  <a
                    href={product.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-900 font-semibold hover:underline"
                  >
                    View listing
                  </a>
                )}
              </div>
            )}

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, index) => (
                  <svg
                    key={index}
                    className={`w-5 h-5 ${
                      index < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 font-medium">{product.rating} out of 5</span>
            </div>

            {/* Price */}
            <div className="mb-8">
              {product.discount ? (
                <div>
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-5xl font-bold text-gray-900">
                      {formattedDiscountedPrice}
                    </span>
                    <span className="text-2xl text-gray-400 line-through">
                      {formattedPrice}
                    </span>
                  </div>
                  <div className="inline-block px-3 py-1 bg-red-100 text-red-700 text-sm font-bold rounded-full">
                    Save {product.discount}% {formattedSavings ? `- ${formattedSavings} OFF` : ''}
                  </div>
                </div>
              ) : (
                <span className="text-5xl font-bold text-gray-900">{formattedPrice}</span>
              )}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Key Features
                </h2>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Buttons */}
            <div className="space-y-4">
              {/* 數量選擇器 */}
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">數量:</span>
                <div className="flex items-center border-2 border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x-2 border-gray-300 font-semibold min-w-[3ch] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-100 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* 加入購物車按鈕 */}
              <button
                onClick={() => {
                  addToCart(product, quantity);
                  setJustAdded(true);
                  setTimeout(() => setJustAdded(false), 2000);
                }}
                className="flex items-center justify-center gap-2 w-full bg-orange-500 text-white py-4 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-lg hover:shadow-xl"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {justAdded ? '已加入購物車 ✓' : '加入購物車'}
              </button>

              <a
                href={product.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-gray-900 text-white text-center py-4 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
              >
                前往官方頁面
              </a>

              <button
                onClick={() => {
                  if (isFavorite(product.id)) {
                    removeFromFavorites(product.id);
                  } else {
                    addToFavorites(product);
                  }
                }}
                className={`flex items-center justify-center gap-2 w-full py-4 px-6 rounded-lg font-semibold transition-colors ${
                  isFavorite(product.id)
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill={isFavorite(product.id) ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {isFavorite(product.id) ? '移除最愛' : '加入最愛'}
              </button>
            </div>
          </div>

          {/* Right Column - Images (60%) */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Main Image */}
            <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4 shadow-xl">
              <Image
                src={images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isExclusive && (
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold tracking-wide shadow-lg">
                    EXCLUSIVE
                  </div>
                )}
                {product.discount && (
                  <div className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    -{product.discount}% OFF
                  </div>
                )}
              </div>
            </div>

            {/* Image Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`
                      relative aspect-square rounded-lg overflow-hidden cursor-pointer transition-all
                      ${
                        selectedImage === index
                          ? 'ring-4 ring-gray-900 shadow-lg'
                          : 'ring-2 ring-gray-200 hover:ring-gray-400'
                      }
                    `}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 25vw, 15vw"
                    />
                  </button>
                ))}
              </div>
            )}
        </div>
      </div>

      {/* Intelligence panels */}
      <section className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Auto dimensions & materials</h2>
          {product.insights?.dimensions ? (
            <div className="grid grid-cols-3 text-center mb-4">
              {['width', 'depth', 'height'].map((key) => {
                const value = product.insights?.dimensions?.[key as 'width' | 'depth' | 'height'];
                return (
                  <div key={key}>
                    <div className="text-xs text-gray-500 uppercase tracking-wide">{key}</div>
                    <div className="text-xl font-semibold text-gray-900">
                      {value ? `${Math.round(value)} ${product.insights?.dimensions?.unit ?? 'cm'}` : '—'}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-gray-500 mb-4">Crawler did not find explicit dimensions.</p>
          )}

          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Materials</div>
            <div className="flex flex-wrap gap-2">
              {product.insights?.materials?.length ? (
                product.insights.materials.map((material) => (
                  <span key={material} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                    {material}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-500">Not detected</span>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Style & space classification</h2>
          <div className="mb-6">
            <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Styles</div>
            <div className="flex flex-wrap gap-2">
              {product.insights?.styles?.length ? (
                product.insights.styles.map((style) => (
                  <span key={style} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                    {style}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-500">Not classified</span>
              )}
            </div>
          </div>

          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Spaces</div>
            <div className="flex flex-wrap gap-2">
              {product.insights?.spaces?.length ? (
                product.insights.spaces.map((space) => (
                  <span key={space} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700">
                    {space}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-500">Not classified</span>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">風險偵測</h2>
          <p className="text-sm text-gray-500 mb-4">
            {product.insights?.risk?.summary ?? '目前沒有額外警示。'}
          </p>
          {product.insights?.risk?.details?.length ? (
            <ul className="space-y-3">
              {product.insights.risk.details.map((detail, index) => (
                <li key={`${detail.flag}-${index}`} className="flex items-start gap-3">
                  <span className="mt-1 w-2 h-2 rounded-full bg-gray-900"></span>
                  <div>
                    <div className="font-semibold text-gray-900 flex items-center gap-2">
                      {RISK_LABELS[detail.flag] ?? detail.flag}
                      <span className="px-2 py-0.5 text-xs rounded-full border border-gray-200 text-gray-600">
                        風險等級：{RISK_SEVERITY_TEXT[detail.severity] ?? detail.severity}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">{detail.note}</div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">目前無顯著風險。</p>
          )}

          {product.insights?.risk?.logisticScore && (
            <div className="mt-6">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">
                物流風險指數：{Math.round((product.insights?.risk?.logisticScore ?? 0) * 100)}%
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-gray-900"
                  style={{ width: `${Math.min((product.insights?.risk?.logisticScore ?? 0) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </section>

      {product.recommendations && product.recommendations.length > 0 && (
        <section className="mt-16">
          <div className="flex items-baseline justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">智能推薦替代品</h2>
              <p className="text-gray-600">
                依照價格、材質、風格和評分自動篩出 3 個備選方案
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.recommendations.map((recommendation) => (
              <Link
                key={recommendation.id}
                href={`/product/${recommendation.id}`}
                className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="relative h-48 bg-gray-100">
                  <Image
                    src={recommendation.imageUrl}
                    alt={recommendation.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    {recommendation.sourceName ?? 'RoomHub Catalog'}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 line-clamp-2">
                    {recommendation.name}
                  </div>
                  <div className="text-sm text-gray-600 line-clamp-3">{recommendation.reason}</div>
                  <div className="text-xl font-bold text-gray-900">
                    {formatPrice(recommendation.price, recommendation.currency ?? 'USD')}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  </div>
);
}
