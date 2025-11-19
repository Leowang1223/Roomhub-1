'use client'

// 商品管理後台 - 查看爬蟲資料、手動/批次上架

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Navbar from '@/components/Navbar'
import Image from 'next/image'
import { formatPrice } from '@/lib/formatPrice'

interface Product {
  id: string
  title: string
  price: number
  currency: string
  images: string
  category: string
  source: string
  published: boolean
  publishedAt: string | null
  popularityScore: number
  durabilityRisk: number
  shippingRisk: number
  rating: number
  reviews: number
  sold: number
  createdAt: string
}

interface Stats {
  total: number
  published: number
  unpublished: number
}

export default function AdminProductsPage() {
  const router = useRouter()
  const { data: session, status } = useSession()

  const [products, setProducts] = useState<Product[]>([])
  const [stats, setStats] = useState<Stats>({ total: 0, published: 0, unpublished: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState<'all' | 'published' | 'unpublished'>('all')
  const [search, setSearch] = useState('')
  const [processing, setProcessing] = useState(false)

  // 檢查登入
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  // 載入商品資料
  const loadProducts = async () => {
    setLoading(true)
    try {
      const publishedParam = filter === 'all' ? '' : `&published=${filter === 'published'}`
      const searchParam = search ? `&search=${encodeURIComponent(search)}` : ''

      const response = await fetch(`/api/admin/products?limit=100${publishedParam}${searchParam}`)
      const data = await response.json()

      if (data.success) {
        setProducts(data.data)
        setStats(data.stats)
      }
    } catch (error) {
      console.error('載入商品失敗:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (status === 'authenticated') {
      loadProducts()
    }
  }, [status, filter, search])

  // 全選/取消全選
  const toggleSelectAll = () => {
    if (selectedIds.size === products.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(products.map(p => p.id)))
    }
  }

  // 切換單一選取
  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedIds(newSelected)
  }

  // 批次上架/下架
  const handleBatchAction = async (action: 'publish' | 'unpublish') => {
    if (selectedIds.size === 0) {
      alert('請先選擇商品')
      return
    }

    if (!confirm(`確定要${action === 'publish' ? '上架' : '下架'} ${selectedIds.size} 個商品嗎？`)) {
      return
    }

    setProcessing(true)
    try {
      const response = await fetch('/api/admin/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productIds: Array.from(selectedIds),
          action,
        }),
      })

      const data = await response.json()

      if (data.success) {
        alert(data.message)
        setSelectedIds(new Set())
        loadProducts()
      } else {
        alert(data.message || '操作失敗')
      }
    } catch (error) {
      console.error('批次操作失敗:', error)
      alert('操作失敗，請稍後再試')
    } finally {
      setProcessing(false)
    }
  }

  // 單一商品上架/下架
  const handleSingleToggle = async (product: Product) => {
    setProcessing(true)
    try {
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          published: !product.published,
        }),
      })

      const data = await response.json()

      if (data.success) {
        loadProducts()
      } else {
        alert(data.message || '操作失敗')
      }
    } catch (error) {
      console.error('切換狀態失敗:', error)
      alert('操作失敗，請稍後再試')
    } finally {
      setProcessing(false)
    }
  }

  // 執行爬蟲
  const runCrawler = async (source: string) => {
    if (!confirm(`確定要執行 ${source} 爬蟲嗎？`)) {
      return
    }

    setProcessing(true)
    try {
      const response = await fetch('/api/crawler/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source }),
      })

      const data = await response.json()

      if (data.success) {
        alert(`爬蟲執行成功！\n新增: ${data.stats?.created || 0} 個\n更新: ${data.stats?.updated || 0} 個`)
        loadProducts()
      } else {
        alert(data.message || '爬蟲執行失敗')
      }
    } catch (error) {
      console.error('爬蟲執行失敗:', error)
      alert('爬蟲執行失敗，請稍後再試')
    } finally {
      setProcessing(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
            <div className="text-gray-600">載入中...</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">商品管理</h1>
          <p className="text-gray-600">管理爬蟲商品資料、手動或批次上架</p>
        </div>

        {/* 統計卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-sm text-gray-600 mb-1">總商品數</div>
            <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          </div>
          <div className="bg-green-50 rounded-lg shadow-sm p-6">
            <div className="text-sm text-green-600 mb-1">已上架</div>
            <div className="text-3xl font-bold text-green-700">{stats.published}</div>
          </div>
          <div className="bg-orange-50 rounded-lg shadow-sm p-6">
            <div className="text-sm text-orange-600 mb-1">未上架</div>
            <div className="text-3xl font-bold text-orange-700">{stats.unpublished}</div>
          </div>
        </div>

        {/* 工具列 */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* 搜尋 */}
            <div className="flex-1">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜尋商品名稱或分類..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              />
            </div>

            {/* 過濾器 */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                全部
              </button>
              <button
                onClick={() => setFilter('published')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'published'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                已上架
              </button>
              <button
                onClick={() => setFilter('unpublished')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'unpublished'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                未上架
              </button>
            </div>

            {/* 爬蟲按鈕 */}
            <button
              onClick={() => runCrawler('mock')}
              disabled={processing}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            >
              執行 Mock 爬蟲
            </button>
          </div>

          {/* 批次操作 */}
          {selectedIds.size > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                已選擇 <span className="font-semibold">{selectedIds.size}</span> 個商品
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleBatchAction('publish')}
                  disabled={processing}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors disabled:bg-gray-400"
                >
                  批次上架
                </button>
                <button
                  onClick={() => handleBatchAction('unpublish')}
                  disabled={processing}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition-colors disabled:bg-gray-400"
                >
                  批次下架
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 商品列表 */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-200 flex items-center">
            <input
              type="checkbox"
              checked={selectedIds.size === products.length && products.length > 0}
              onChange={toggleSelectAll}
              className="w-4 h-4 text-gray-900 rounded focus:ring-gray-500"
            />
            <span className="ml-3 text-sm font-medium text-gray-700">全選</span>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">沒有找到商品</p>
              <p className="text-sm text-gray-400 mt-2">試試執行爬蟲或調整篩選條件</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {products.map((product) => {
                const images = JSON.parse(product.images)
                const imageUrl = images[0] || '/placeholder.png'

                return (
                  <div
                    key={product.id}
                    className="p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      {/* 選取框 */}
                      <input
                        type="checkbox"
                        checked={selectedIds.has(product.id)}
                        onChange={() => toggleSelect(product.id)}
                        className="mt-1 w-4 h-4 text-gray-900 rounded focus:ring-gray-500"
                      />

                      {/* 商品圖片 */}
                      <div className="relative w-20 h-20 flex-shrink-0 rounded overflow-hidden bg-gray-100">
                        <Image
                          src={imageUrl}
                          alt={product.title}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* 商品資訊 */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">
                              {product.title}
                            </h3>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                              <span>{product.category}</span>
                              <span>•</span>
                              <span className="capitalize">{product.source}</span>
                              <span>•</span>
                              <span>{formatPrice(product.price, product.currency)}</span>
                            </div>
                          </div>

                          {/* 狀態與操作 */}
                          <div className="flex items-center gap-3">
                            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                              product.published
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              {product.published ? '已上架' : '未上架'}
                            </div>
                            <button
                              onClick={() => handleSingleToggle(product)}
                              disabled={processing}
                              className={`px-4 py-1 text-sm rounded-lg font-medium transition-colors ${
                                product.published
                                  ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                                  : 'bg-green-100 text-green-700 hover:bg-green-200'
                              } disabled:opacity-50`}
                            >
                              {product.published ? '下架' : '上架'}
                            </button>
                          </div>
                        </div>

                        {/* AI 評分 */}
                        <div className="mt-3 flex items-center gap-4 text-xs">
                          <div className="flex items-center gap-1">
                            <span className="text-gray-500">熱門度:</span>
                            <span className="font-medium text-blue-600">
                              {product.popularityScore?.toFixed(0) || 0}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-gray-500">耐用風險:</span>
                            <span className="font-medium text-yellow-600">
                              {product.durabilityRisk?.toFixed(0) || 0}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-gray-500">運輸風險:</span>
                            <span className="font-medium text-purple-600">
                              {product.shippingRisk?.toFixed(0) || 0}
                            </span>
                          </div>
                          {product.rating > 0 && (
                            <div className="flex items-center gap-1">
                              <span className="text-gray-500">評分:</span>
                              <span className="font-medium text-orange-600">
                                ⭐ {product.rating.toFixed(1)} ({product.reviews} 則)
                              </span>
                            </div>
                          )}
                          {product.sold > 0 && (
                            <div className="flex items-center gap-1">
                              <span className="text-gray-500">銷量:</span>
                              <span className="font-medium text-gray-700">
                                {product.sold}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
