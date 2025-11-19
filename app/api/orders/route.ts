// 訂單 API - 查詢用戶訂單

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    // 檢查用戶是否登入
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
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

    // 獲取訂單
    const orders = await prisma.order.findMany({
      where: {
        userId: user.id,
      },
      include: {
        items: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // 格式化訂單資料
    const formattedOrders = orders.map((order) => ({
      ...order,
      shippingAddress: JSON.parse(order.shippingAddress),
    }))

    return NextResponse.json({
      success: true,
      data: formattedOrders,
    })
  } catch (error) {
    console.error('Get orders error:', error)
    return NextResponse.json(
      { success: false, message: '獲取訂單失敗' },
      { status: 500 }
    )
  }
}
