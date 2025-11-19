// 單一商品管理 API

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

// GET - 獲取單一商品詳情
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const { id } = await params

    const product = await prisma.product.findUnique({
      where: { id },
    })

    if (!product) {
      return NextResponse.json(
        { success: false, message: '找不到商品' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: product,
    })
  } catch (error) {
    console.error('獲取商品詳情失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '獲取商品詳情失敗',
      },
      { status: 500 }
    )
  }
}

// PATCH - 更新單一商品
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const { id } = await params
    const body = await request.json()
    const { published, ...updateData } = body

    // 如果更新上架狀態
    if (typeof published === 'boolean') {
      updateData.published = published
      if (published) {
        updateData.publishedAt = new Date()
      }
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...updateData,
        updatedAt: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      data: product,
      message: '商品更新成功',
    })
  } catch (error) {
    console.error('更新商品失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '更新商品失敗',
      },
      { status: 500 }
    )
  }
}

// DELETE - 刪除單一商品
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const { id } = await params

    await prisma.product.delete({
      where: { id },
    })

    return NextResponse.json({
      success: true,
      message: '商品刪除成功',
    })
  } catch (error) {
    console.error('刪除商品失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '刪除商品失敗',
      },
      { status: 500 }
    )
  }
}
