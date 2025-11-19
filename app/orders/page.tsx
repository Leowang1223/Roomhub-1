'use client'

// 訂單管理頁面

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import { formatPrice } from '@/lib/formatPrice'
import Image from 'next/image'
import type { Order } from '@/types/order'

export default function OrdersPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated') {
      fetchOrders()
    }
  }, [status, router])

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders')
      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || '獲取訂單失敗')
      }

      setOrders(data.data)
    } catch (err: any) {
      setError(err.message || '獲取訂單失敗')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: { text: '處理中', color: 'bg-yellow-100 text-yellow-800' },
      completed: { text: '已完成', color: 'bg-green-100 text-green-800' },
      cancelled: { text: '已取消', color: 'bg-red-100 text-red-800' },
    }
    const badge = badges[status as keyof typeof badges] || badges.pending
    return (
      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${badge.color}`}>
        {badge.text}
      </span>
    )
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

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">我的訂單</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <svg
              className="w-24 h-24 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">尚無訂單</h2>
            <p className="text-gray-600 mb-6">您還沒有建立任何訂單</p>
            <a
              href="/"
              className="inline-block px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              開始購物
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* 訂單標題 */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-sm text-gray-600">訂單編號</p>
                      <p className="text-lg font-mono font-bold text-gray-900">
                        {order.orderNumber}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm text-gray-600">訂單日期</p>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(order.createdAt).toLocaleDateString('zh-TW')}
                        </p>
                      </div>

                      <div>
                        {getStatusBadge(order.status)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 商品列表 */}
                <div className="px-6 py-4">
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="relative w-20 h-20 flex-shrink-0">
                          {item.imageUrl && (
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover rounded"
                            />
                          )}
                        </div>

                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500 mt-1">數量: {item.quantity}</p>
                          <p className="text-sm font-semibold text-gray-900 mt-1">
                            {formatPrice(item.price, 'TWD')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 訂單總計 */}
                <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                      <p>商品小計: {formatPrice(order.subtotal, 'TWD')}</p>
                      <p>運費: {order.shippingCost === 0 ? '免運' : formatPrice(order.shippingCost, 'TWD')}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-gray-600 mb-1">訂單總額</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {formatPrice(order.totalPrice, 'TWD')}
                      </p>
                    </div>
                  </div>

                  {/* 配送地址 */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">配送地址</p>
                    <p className="text-sm text-gray-900">
                      {order.shippingAddress.name} · {order.shippingAddress.phone}
                    </p>
                    <p className="text-sm text-gray-900">
                      {order.shippingAddress.city} {order.shippingAddress.address}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
