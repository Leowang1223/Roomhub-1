// 訂單相關型別定義

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  totalPrice: number
  status: 'pending' | 'completed' | 'cancelled'
  shippingAddress: ShippingAddress
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  id: string
  furnitureId: string
  name: string
  price: number
  quantity: number
  imageUrl?: string
}

export interface ShippingAddress {
  name: string
  phone: string
  address: string
  city: string
  region: string
  postalCode: string
  country: string
}

export interface CheckoutRequest {
  items: {
    furnitureId: string
    quantity: number
  }[]
  shippingAddress: ShippingAddress
  paymentMethod: string
}

export interface CheckoutResponse {
  orderId: string
  orderNumber: string
  success: boolean
  message?: string
}
