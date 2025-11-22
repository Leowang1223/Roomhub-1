'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import { formatPrice } from '@/lib/formatPrice'

interface Product {
  id: string
  title: string
  price: number
  currency: string
  images: string
  category: string
  tags: string | null
  source: string
  rating: number
  reviews: number
  material: string | null
  style: string | null
}

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category')
  const tagParam = searchParams.get('tag')

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'all')
  const [selectedTag, setSelectedTag] = useState<string>(tagParam || 'all')
  const [categories, setCategories] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])

  // 載入商品資料
  useEffect(() => {
    loadProducts()
  }, [selectedCategory, selectedTag])

  const loadProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      params.append('published', 'true') // 只顯示已上架商品

      if (selectedCategory && selectedCategory !== 'all') {
        params.append('category', selectedCategory)
      }

      if (selectedTag && selectedTag !== 'all') {
        params.append('tag', selectedTag)
      }

      const response = await fetch(`/api/products?${params.toString()}`)
      const data = await response.json()

      if (data.success) {
        setProducts(data.data)

        // 提取所有分類
        const uniqueCategories = Array.from(
          new Set(data.data.map((p: Product) => p.category))
        ) as string[]
        setCategories(uniqueCategories.sort())

        // 提取所有標籤
        const allTags = new Set<string>()
        data.data.forEach((p: Product) => {
          if (p.tags) {
            try {
              const productTags = JSON.parse(p.tags)
              productTags.forEach((tag: string) => allTags.add(tag))
            } catch (e) {
              // 忽略解析錯誤
            }
          }
        })
        setTags(Array.from(allTags).sort())
      }
    } catch (error) {
      console.error('載入商品失敗:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
            <div className="text-gray-600">載入商品中...</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 頁面標題 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">商品目錄</h1>
          <p className="text-gray-600">探索我們精選的家具商品</p>
        </div>

        {/* 篩選器 */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 分類篩選 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                分類
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              >
                <option value="all">全部分類</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* 標籤篩選 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                標籤
              </label>
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              >
                <option value="all">全部標籤</option>
                {tags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 當前篩選狀態 */}
          {(selectedCategory !== 'all' || selectedTag !== 'all') && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-sm text-gray-600">篩選條件:</span>
              {selectedCategory !== 'all' && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  分類: {selectedCategory}
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className="ml-2 text-blue-900 hover:text-blue-700"
                  >
                    ×
                  </button>
                </span>
              )}
              {selectedTag !== 'all' && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                  標籤: {selectedTag}
                  <button
                    onClick={() => setSelectedTag('all')}
                    className="ml-2 text-purple-900 hover:text-purple-700"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSelectedTag('all')
                }}
                className="text-sm text-gray-600 hover:text-gray-900 underline"
              >
                清除全部
              </button>
            </div>
          )}
        </div>

        {/* 商品數量 */}
        <div className="mb-6">
          <p className="text-gray-600">
            共找到 <span className="font-semibold text-gray-900">{products.length}</span> 個商品
          </p>
        </div>

        {/* 商品網格 */}
        {products.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">沒有找到符合條件的商品</p>
            <p className="text-sm text-gray-400 mt-2">試試調整篩選條件</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => {
              const images = JSON.parse(product.images)
              const imageUrl = images[0] || '/placeholder.png'
              const productTags = product.tags ? JSON.parse(product.tags) : []

              return (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* 商品圖片 */}
                  <div className="relative aspect-square bg-gray-100">
                    <Image
                      src={imageUrl}
                      alt={product.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.source && (
                      <div className="absolute top-2 right-2 px-2 py-1 bg-white/90 rounded text-xs font-medium text-gray-700 capitalize">
                        {product.source}
                      </div>
                    )}
                  </div>

                  {/* 商品資訊 */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </h3>

                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm text-gray-600">{product.category}</span>
                      {product.material && (
                        <>
                          <span className="text-gray-400">•</span>
                          <span className="text-sm text-gray-600">{product.material}</span>
                        </>
                      )}
                    </div>

                    {/* 標籤 */}
                    {productTags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {productTags.slice(0, 3).map((tag: string, idx: number) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                        {productTags.length > 3 && (
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                            +{productTags.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    {/* 評分 */}
                    {product.rating > 0 && (
                      <div className="flex items-center gap-1 mb-2">
                        <span className="text-yellow-500">⭐</span>
                        <span className="text-sm font-medium text-gray-700">
                          {product.rating.toFixed(1)}
                        </span>
                        <span className="text-sm text-gray-500">
                          ({product.reviews})
                        </span>
                      </div>
                    )}

                    {/* 價格 */}
                    <div className="text-xl font-bold text-gray-900">
                      {formatPrice(product.price, product.currency)}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
