// 購物車相關型別定義

import { Furniture } from './furniture'

export interface CartItem {
  id: string
  furniture: Furniture
  quantity: number
  addedAt: Date
}

export interface Cart {
  items: CartItem[]
  totalItems: number
  subtotal: number
  shippingCost: number
  totalPrice: number
}

export interface ShippingInfo {
  cost: number
  method: 'standard' | 'express' | 'freight'
  estimatedDays: number
  region: string
}

export interface BundleOption {
  id: string
  name: string
  items: Furniture[]
  variant: 'budget' | 'standard' | 'premium'
  discountPercent: number
  originalPrice: number
  finalPrice: number
}
