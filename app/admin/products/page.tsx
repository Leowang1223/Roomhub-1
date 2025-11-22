'use client'

// 商品管理後台 - 查看商品、手動上架/下架/刪除

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Image from 'next/image'
import { formatPrice } from '@/lib/formatPrice'

interface Product {
  id: number
  title: string
  price: number
  currency: string
  mainImageUrl: string
  imagesJson: string
  category: string
  source: string
  status: 'DRAFT' | 'APPROVED' | 'HIDDEN' | 'PENDING' | 'MAPPED' | 'REJECTED'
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
  approved: number
  draft: number
  hidden: number
}

export default function AdminProductsPage() {
  const router = useRouter()
  const { data: session, status } = useSession()

  const [products, setProducts] = useState<Product[]>([])
  const [stats, setStats] = useState<Stats>({ total: 0, approved: 0, draft: 0, hidden: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [filter, setFilter] = useState<'all' | 'APPROVED' | 'DRAFT' | 'HIDDEN'>('all')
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
      const statusParam = filter === 'all' ? '' : `&status=${filter}`
      const searchParam = search ? `&search=${encodeURIComponent(search)}` : ''

      const response = await fetch(`/api/admin/products?limit=100${statusParam}${searchParam}`)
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
  const toggleSelect = (id: number) => {
    const newSelected = new Set(selectedIds)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedIds(newSelected)
  }

  // 批次操作
  const handleBatchAction = async (action: 'publish' | 'unpublish' | 'delete') => {
    if (selectedIds.size === 0) {
      alert('請先選擇商品')
      return
    }

    const actionText = action === 'publish' ? '上架' : action === 'unpublish' ? '下架' : '刪除'
    if (!confirm(`確定要${actionText} ${selectedIds.size} 個商品嗎？`)) {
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
    const action = product.status === 'APPROVED' ? 'unpublish' : 'publish'
    setProcessing(true)
    try {
      const response = await fetch('/api/admin/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productIds: [product.id],
          action,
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

  // 刪除單一商品
  const handleDelete = async (product: Product) => {
    if (!confirm(`確定要刪除「${product.title}」嗎？此操作無法恢復！`)) {
      return
    }

    setProcessing(true)
    try {
      const response = await fetch('/api/admin/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productIds: [product.id],
          action: 'delete',
        }),
      })

      const data = await response.json()

      if (data.success) {
        alert('商品已刪除')
        loadProducts()
      } else {
        alert(data.message || '刪除失敗')
      }
    } catch (error) {
      console.error('刪除失敗:', error)
      alert('刪除失敗，請稍後再試')
    } finally {
      setProcessing(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return { bg: 'bg-green-100', text: 'text-green-700', label: '已上架' }
      case 'DRAFT':
        return { bg: 'bg-gray-100', text: 'text-gray-600', label: '草稿' }
      case 'HIDDEN':
        return { bg: 'bg-orange-100', text: 'text-orange-700', label: '已下架' }
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-600', label: status }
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
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">商品管理</h1>
            <p className="text-gray-600">管理商品資料、手動上架或下架</p>
          </div>
          <Link
            href="/admin/products/new"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            + 新增商品
          </Link>
        </div>

        {/* 統計卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="text-sm text-gray-600 mb-1">總商品數</div>
            <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
          </div>
          <div className="bg-green-50 rounded-lg shadow-sm p-6">
            <div className="text-sm text-green-600 mb-1">已上架</div>
            <div className="text-3xl font-bold text-green-700">{stats.approved}</div>
          </div>
          <div className="bg-gray-50 rounded-lg shadow-sm p-6 border">
            <div className="text-sm text-gray-600 mb-1">草稿</div>
            <div className="text-3xl font-bold text-gray-700">{stats.draft}</div>
          </div>
          <div className="bg-orange-50 rounded-lg shadow-sm p-6">
            <div className="text-sm text-orange-600 mb-1">已下架</div>
            <div className="text-3xl font-bold text-orange-700">{stats.hidden}</div>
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
                onClick={() => setFilter('APPROVED')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'APPROVED'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                已上架
              </button>
              <button
                onClick={() => setFilter('DRAFT')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'DRAFT'
                    ? 'bg-gray-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                草稿
              </button>
              <button
                onClick={() => setFilter('HIDDEN')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === 'HIDDEN'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                已下架
              </button>
            </div>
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
                <button
                  onClick={() => handleBatchAction('delete')}
                  disabled={processing}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:bg-gray-400"
                >
                  批次刪除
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
              <p className="text-sm text-gray-400 mt-2">試試調整篩選條件或新增商品</p>
              <Link
                href="/admin/products/new"
                className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                新增第一個商品
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {products.map((product) => {
                const imageUrl = product.mainImageUrl || '/placeholder.png'
                const badge = getStatusBadge(product.status)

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
                              <span className="capitalize">{product.source || 'manual'}</span>
                              <span>•</span>
                              <span>{formatPrice(product.price, product.currency)}</span>
                            </div>
                          </div>

                          {/* 狀態與操作 */}
                          <div className="flex items-center gap-3">
                            <div className={`px-3 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}>
                              {badge.label}
                            </div>
                            <button
                              onClick={() => handleSingleToggle(product)}
                              disabled={processing}
                              className={`px-4 py-1 text-sm rounded-lg font-medium transition-colors ${
                                product.status === 'APPROVED'
                                  ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                                  : 'bg-green-100 text-green-700 hover:bg-green-200'
                              } disabled:opacity-50`}
                            >
                              {product.status === 'APPROVED' ? '下架' : '上架'}
                            </button>
                            <button
                              onClick={() => handleDelete(product)}
                              disabled={processing}
                              className="px-4 py-1 text-sm rounded-lg font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors disabled:opacity-50"
                            >
                              刪除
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
                          {product.rating > 0 && (
                            <div className="flex items-center gap-1">
                              <span className="text-gray-500">評分:</span>
                              <span className="font-medium text-orange-600">
                                {product.rating.toFixed(1)} ({product.reviews} 則)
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
