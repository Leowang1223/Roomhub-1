'use client'

// 家具熱點元件 - 在設計圖上顯示可點擊的家具位置

import { useState } from 'react'
import Image from 'next/image'
import { formatPrice } from '@/lib/formatPrice'
import type { FurnitureItem } from '@/types/ai-designer'
import { useCart } from '@/contexts/CartContext'

interface FurnitureHotspotProps {
  item: FurnitureItem
  onClick?: () => void
}

export default function FurnitureHotspot({ item, onClick }: FurnitureHotspotProps) {
  const [showPopup, setShowPopup] = useState(false)
  const [selectedVariant, setSelectedVariant] = useState<'budget' | 'standard' | 'premium'>('standard')
  const { addToCart } = useCart()

  const variants = item.budgetAlternatives
  const currentFurniture = variants[selectedVariant]

  const handleAddToCart = () => {
    if (currentFurniture && 'id' in currentFurniture) {
      addToCart({
        id: currentFurniture.id,
        name: currentFurniture.name,
        price: currentFurniture.price,
        currency: currentFurniture.currency,
        imageUrl: currentFurniture.imageUrl,
        category: '',
        rating: 0,
        description: currentFurniture.description || '',
        officialUrl: '',
      }, 1)
    }
  }

  return (
    <>
      {/* 熱點標記 */}
      <div
        className="absolute cursor-pointer group"
        style={{
          left: `${item.position.x}%`,
          top: `${item.position.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
        onMouseEnter={() => setShowPopup(true)}
        onMouseLeave={() => setShowPopup(false)}
        onClick={(e) => {
          e.stopPropagation()
          setShowPopup(!showPopup)
          onClick?.()
        }}
      >
        {/* 脈衝動畫圓點 */}
        <div className="relative">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path
                fillRule="evenodd"
                d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          {/* 脈衝動畫 */}
          <div className="absolute inset-0 w-8 h-8 bg-orange-500 rounded-full animate-ping opacity-75"></div>
        </div>

        {/* Hover 提示氣泡 */}
        {showPopup && (
          <div
            className="absolute z-50 bg-white rounded-lg shadow-2xl border border-gray-200 w-80 p-4"
            style={{
              bottom: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginBottom: '12px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* 箭頭 */}
            <div
              className="absolute w-3 h-3 bg-white border-r border-b border-gray-200 transform rotate-45"
              style={{
                bottom: '-6px',
                left: '50%',
                marginLeft: '-6px',
              }}
            />

            {/* 內容 */}
            <div className="relative">
              {/* 圖片 */}
              <div className="relative w-full h-40 mb-3 rounded-lg overflow-hidden">
                <Image
                  src={currentFurniture.imageUrl}
                  alt={currentFurniture.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* 商品資訊 */}
              <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                {currentFurniture.name}
              </h3>

              <p className="text-sm text-gray-500 mb-2">
                {currentFurniture.sourceName}
              </p>

              <p className="text-lg font-bold text-gray-900 mb-3">
                {formatPrice(currentFurniture.price, currentFurniture.currency || 'TWD')}
              </p>

              {/* 預算選項 */}
              <div className="mb-3">
                <p className="text-xs text-gray-600 mb-2">選擇預算方案：</p>
                <div className="grid grid-cols-3 gap-2">
                  {variants.budget && (
                    <button
                      onClick={() => setSelectedVariant('budget')}
                      className={`px-2 py-1 text-xs rounded border transition-colors ${
                        selectedVariant === 'budget'
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-orange-500'
                      }`}
                    >
                      經濟 (-10%)
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedVariant('standard')}
                    className={`px-2 py-1 text-xs rounded border transition-colors ${
                      selectedVariant === 'standard'
                        ? 'bg-orange-500 text-white border-orange-500'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-orange-500'
                    }`}
                  >
                    標準
                  </button>

                  {variants.premium && (
                    <button
                      onClick={() => setSelectedVariant('premium')}
                      className={`px-2 py-1 text-xs rounded border transition-colors ${
                        selectedVariant === 'premium'
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-orange-500'
                      }`}
                    >
                      豪華 (+15%)
                    </button>
                  )}
                </div>
              </div>

              {/* 按鈕 */}
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-orange-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors"
                >
                  加入購物車
                </button>

                <a
                  href={`/product/${currentFurniture.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  查看
                </a>
              </div>

              {currentFurniture.matchScore !== undefined && (
                <p className="mt-2 text-xs text-gray-500 text-center">
                  相似度: {currentFurniture.matchScore}%
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
