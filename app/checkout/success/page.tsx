'use client'

// 結帳成功頁面

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import { Suspense } from 'react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('orderNumber')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          {/* 成功圖示 */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          {/* 標題 */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            訂單建立成功！
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            感謝您的購買，我們已收到您的訂單
          </p>

          {/* 訂單編號 */}
          {orderNumber && (
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <p className="text-sm text-gray-600 mb-2">訂單編號</p>
              <p className="text-2xl font-mono font-bold text-gray-900">
                {orderNumber}
              </p>
            </div>
          )}

          {/* 提示訊息 */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <p className="text-sm text-blue-800">
              這是測試訂單，不會實際扣款或配送商品
            </p>
          </div>

          {/* 操作按鈕 */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/orders"
              className="px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              查看訂單詳情
            </Link>

            <Link
              href="/"
              className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              繼續購物
            </Link>
          </div>

          {/* 額外資訊 */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">接下來會發生什麼？</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-orange-600">1</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">訂單確認</h3>
                <p className="text-sm text-gray-600">
                  我們會發送確認郵件到您的信箱
                </p>
              </div>

              <div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-orange-600">2</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">準備出貨</h3>
                <p className="text-sm text-gray-600">
                  商品會在 1-3 個工作天內準備完成
                </p>
              </div>

              <div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                  <span className="text-xl font-bold text-orange-600">3</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">配送到府</h3>
                <p className="text-sm text-gray-600">
                  預計 3-7 個工作天送達
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
            <div className="text-gray-600">載入中...</div>
          </div>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  )
}
