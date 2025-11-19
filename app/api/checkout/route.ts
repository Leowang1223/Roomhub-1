// 結帳 API - 建立訂單

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'
import type { CheckoutRequest } from '@/types/order'

export async function POST(request: NextRequest) {
  try {
    // 檢查用戶是否登入
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const body: CheckoutRequest = await request.json()
    const { items, shippingAddress, paymentMethod } = body

    if (!items || items.length === 0) {
      return NextResponse.json(
        { success: false, message: '購物車是空的' },
        { status: 400 }
      )
    }

    // 查找用戶
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, message: '用戶不存在' },
        { status: 404 }
      )
    }

    // 獲取產品資訊並計算價格
    const productsResponse = await fetch(
      `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/products`
    )
    const productsData = await productsResponse.json()
    const allProducts = productsData.data || []

    // 計算訂單總額
    let subtotal = 0
    const orderItems = items.map((item) => {
      const product = allProducts.find((p: any) => p.id === item.furnitureId)
      if (!product) {
        throw new Error(`商品 ${item.furnitureId} 不存在`)
      }

      const itemTotal = product.price * item.quantity
      subtotal += itemTotal

      return {
        furnitureId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        imageUrl: product.imageUrl,
      }
    })

    // 計算運費（簡化版）
    const shippingCost = subtotal >= 5000 ? 0 : 300
    const totalPrice = subtotal + shippingCost

    // 生成訂單編號
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // 建立訂單
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        orderNumber,
        subtotal,
        shippingCost,
        totalPrice,
        status: 'completed', // MVP 假結帳直接完成
        shippingAddress: JSON.stringify(shippingAddress),
        items: {
          create: orderItems,
        },
      },
      include: {
        items: true,
      },
    })

    return NextResponse.json({
      success: true,
      orderId: order.id,
      orderNumber: order.orderNumber,
      message: '訂單建立成功',
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { success: false, message: '訂單建立失敗' },
      { status: 500 }
    )
  }
}
