'use client'

// 設計圖查看器 - 顯示 AI 生成的設計圖和家具熱點

import { useState } from 'react'
import Image from 'next/image'
import FurnitureHotspot from './FurnitureHotspot'
import type { AIDesignResult } from '@/types/ai-designer'
import { formatPrice } from '@/lib/formatPrice'

interface DesignViewerProps {
  result: AIDesignResult
  onAddBundle?: (variant: 'budget' | 'standard' | 'premium') => void
}

export default function DesignViewer({ result, onAddBundle }: DesignViewerProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const currentImage = result.designImages[selectedImageIndex]

  return (
    <div className="space-y-6">
      {/* 主要設計圖 */}
      <div className="relative bg-gray-100 rounded-2xl overflow-hidden">
        {/* 圖片容器 */}
        <div className="relative w-full aspect-[16/9]">
          <Image
            src={currentImage.url}
            alt={`設計方案 ${selectedImageIndex + 1}`}
            fill
            className="object-cover"
            priority
            quality={100}
            unoptimized
          />

          {/* 家具熱點 */}
          {result.furnitureItems.map((item, index) => (
            <FurnitureHotspot
              key={`${item.id}-${index}`}
              item={item}
            />
          ))}

          {/* 解析度標籤 */}
          <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs">
            {currentImage.resolution.width} × {currentImage.resolution.height}
          </div>
        </div>
      </div>

      {/* 設計圖切換 */}
      {result.designImages.length > 1 && (
        <div className="grid grid-cols-3 gap-4">
          {result.designImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                selectedImageIndex === index
                  ? 'border-orange-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
            >
              <Image
                src={image.url}
                alt={`設計方案 ${index + 1}`}
                fill
                className="object-cover"
              />

              {/* 變體標籤 */}
              <div className="absolute bottom-2 left-2 bg-white/90 px-2 py-1 rounded text-xs font-medium">
                {image.variant === 'budget' && '經濟版'}
                {image.variant === 'standard' && '標準版'}
                {image.variant === 'premium' && '豪華版'}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 整套購買選項 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">整套購買方案</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 經濟版 */}
          <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-orange-500 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900">經濟版</h4>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                省 10%
              </span>
            </div>

            <p className="text-2xl font-bold text-gray-900 mb-3">
              {formatPrice(result.totalCost.budget, 'TWD')}
            </p>

            <p className="text-sm text-gray-600 mb-4">
              {result.furnitureItems.length} 件家具
            </p>

            <button
              onClick={() => onAddBundle?.('budget')}
              className="w-full bg-gray-100 text-gray-900 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
            >
              加入購物車
            </button>
          </div>

          {/* 標準版 */}
          <div className="border-2 border-orange-500 rounded-lg p-4 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              推薦
            </div>

            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900">標準版</h4>
            </div>

            <p className="text-2xl font-bold text-gray-900 mb-3">
              {formatPrice(result.totalCost.standard, 'TWD')}
            </p>

            <p className="text-sm text-gray-600 mb-4">
              {result.furnitureItems.length} 件家具
            </p>

            <button
              onClick={() => onAddBundle?.('standard')}
              className="w-full bg-orange-500 text-white py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
            >
              加入購物車
            </button>
          </div>

          {/* 豪華版 */}
          <div className="border-2 border-gray-200 rounded-lg p-4 hover:border-orange-500 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900">豪華版</h4>
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                頂級
              </span>
            </div>

            <p className="text-2xl font-bold text-gray-900 mb-3">
              {formatPrice(result.totalCost.premium, 'TWD')}
            </p>

            <p className="text-sm text-gray-600 mb-4">
              {result.furnitureItems.length} 件家具
            </p>

            <button
              onClick={() => onAddBundle?.('premium')}
              className="w-full bg-gray-900 text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              加入購物車
            </button>
          </div>
        </div>
      </div>

      {/* 家具清單 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          家具清單 ({result.furnitureItems.length} 件)
        </h3>

        <div className="space-y-3">
          {result.furnitureItems.map((item, index) => (
            <div
              key={`${item.id}-list-${index}`}
              className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="relative w-16 h-16 flex-shrink-0 rounded overflow-hidden">
                <Image
                  src={item.furniture.imageUrl}
                  alt={item.furniture.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-900 truncate">
                  {item.furniture.name}
                </h4>
                <p className="text-sm text-gray-500">
                  {item.furniture.category}
                </p>
              </div>

              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  {formatPrice(item.furniture.price, 'TWD')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 提示 */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex gap-3">
          <svg
            className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">如何使用熱點：</p>
            <ul className="space-y-1">
              <li>• 將滑鼠移到橘色圓點上查看家具詳情</li>
              <li>• 點擊熱點可選擇不同預算方案</li>
              <li>• 可直接加入購物車或查看詳細資訊</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
