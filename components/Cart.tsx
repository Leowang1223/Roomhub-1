'use client'

// 購物車側邊欄元件

import { useCart } from '@/contexts/CartContext'
import { formatPrice } from '@/lib/formatPrice'
import Image from 'next/image'
import Link from 'next/link'

interface CartProps {
  isOpen: boolean
  onClose: () => void
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { cart, removeFromCart, updateQuantity } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Side Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">
            購物車 ({cart.totalItems})
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg
                className="w-24 h-24 text-gray-300 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <p className="text-lg text-gray-600 mb-2">購物車是空的</p>
              <p className="text-sm text-gray-400">
                快去選購您喜歡的商品吧！
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map(item => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-gray-50 rounded-lg"
                >
                  {/* Image */}
                  <div className="relative w-20 h-20 flex-shrink-0">
                    <Image
                      src={item.furniture.imageUrl}
                      alt={item.furniture.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {item.furniture.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.furniture.category}
                    </p>
                    <p className="text-sm font-semibold text-gray-900 mt-2">
                      {formatPrice(item.furniture.price, item.furniture.currency)}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.furniture.id, item.quantity - 1)
                        }
                        className="w-6 h-6 flex items-center justify-center bg-white border border-gray-300 rounded hover:bg-gray-100"
                      >
                        -
                      </button>
                      <span className="text-sm font-medium min-w-[2ch] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.furniture.id, item.quantity + 1)
                        }
                        className="w-6 h-6 flex items-center justify-center bg-white border border-gray-300 rounded hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.furniture.id)}
                    className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors"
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
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer (總計與結帳) */}
        {cart.items.length > 0 && (
          <div className="border-t border-gray-200 p-6 space-y-4">
            {/* Subtotal */}
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">商品小計</span>
              <span className="font-medium">
                {formatPrice(cart.subtotal, 'TWD')}
              </span>
            </div>

            {/* Shipping */}
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">運費</span>
              <span className="font-medium">
                {cart.shippingCost === 0 ? (
                  <span className="text-green-600">免運</span>
                ) : (
                  formatPrice(cart.shippingCost, 'TWD')
                )}
              </span>
            </div>

            {/* Total */}
            <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-4">
              <span>總計</span>
              <span>{formatPrice(cart.totalPrice, 'TWD')}</span>
            </div>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              className="block w-full bg-gray-900 text-white text-center py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              onClick={onClose}
            >
              前往結帳
            </Link>

            {/* Continue Shopping */}
            <button
              onClick={onClose}
              className="block w-full text-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              繼續購物
            </button>
          </div>
        )}
      </div>
    </>
  )
}
