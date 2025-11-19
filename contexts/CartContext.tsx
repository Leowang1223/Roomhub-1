'use client'

// 購物車 Context - 管理購物車狀態

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { Furniture } from '@/types/furniture'
import type { CartItem, Cart as CartType } from '@/types/cart'
import { calculateShipping, isFreeShipping } from '@/lib/shipping'

interface CartContextType {
  cart: CartType
  addToCart: (furniture: Furniture, quantity?: number) => void
  removeFromCart: (furnitureId: string) => void
  updateQuantity: (furnitureId: string, quantity: number) => void
  clearCart: () => void
  isInCart: (furnitureId: string) => boolean
  getItemQuantity: (furnitureId: string) => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  // 從 localStorage 載入購物車
  useEffect(() => {
    const stored = localStorage.getItem('cart')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setItems(parsed.map((item: any) => ({
          ...item,
          addedAt: new Date(item.addedAt),
        })))
      } catch (error) {
        console.error('載入購物車失敗:', error)
      }
    }
    setHydrated(true)
  }, [])

  // 儲存到 localStorage
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('cart', JSON.stringify(items))
    }
  }, [items, hydrated])

  // 計算購物車總計
  const calculateCart = (): CartType => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce(
      (sum, item) => sum + item.furniture.price * item.quantity,
      0
    )

    const furnitureList = items.flatMap(item =>
      Array(item.quantity).fill(item.furniture)
    )

    const shippingCost = isFreeShipping(subtotal)
      ? 0
      : items.length > 0
      ? calculateShipping(furnitureList).cost
      : 0

    const totalPrice = subtotal + shippingCost

    return {
      items,
      totalItems,
      subtotal,
      shippingCost,
      totalPrice,
    }
  }

  const addToCart = (furniture: Furniture, quantity: number = 1) => {
    setItems(prev => {
      const existing = prev.find(item => item.furniture.id === furniture.id)

      if (existing) {
        // 更新數量
        return prev.map(item =>
          item.furniture.id === furniture.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      } else {
        // 新增商品
        return [
          ...prev,
          {
            id: `cart-${Date.now()}-${furniture.id}`,
            furniture,
            quantity,
            addedAt: new Date(),
          },
        ]
      }
    })
  }

  const removeFromCart = (furnitureId: string) => {
    setItems(prev => prev.filter(item => item.furniture.id !== furnitureId))
  }

  const updateQuantity = (furnitureId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(furnitureId)
      return
    }

    setItems(prev =>
      prev.map(item =>
        item.furniture.id === furnitureId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const isInCart = (furnitureId: string): boolean => {
    return items.some(item => item.furniture.id === furnitureId)
  }

  const getItemQuantity = (furnitureId: string): number => {
    return items.find(item => item.furniture.id === furnitureId)?.quantity || 0
  }

  const cart = calculateCart()

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart 必須在 CartProvider 內使用')
  }
  return context
}
