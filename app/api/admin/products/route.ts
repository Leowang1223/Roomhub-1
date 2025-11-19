// 商品管理 API - 批次操作與查詢

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

// GET - 獲取商品列表（支援過濾）
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)

    // 查詢參數
    const published = searchParams.get('published') // 'true', 'false', 或 null（全部）
    const source = searchParams.get('source')
    const search = searchParams.get('search')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    // 建立查詢條件
    const where: any = {}

    if (published !== null) {
      where.published = published === 'true'
    }

    if (source) {
      where.source = source
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } },
      ]
    }

    // 查詢商品
    const products = await prisma.product.findMany({
      where,
      orderBy: { [sortBy]: sortOrder },
      take: limit,
      skip: offset,
    })

    // 統計資訊
    const total = await prisma.product.count({ where })
    const publishedCount = await prisma.product.count({ where: { published: true } })
    const unpublishedCount = await prisma.product.count({ where: { published: false } })

    return NextResponse.json({
      success: true,
      data: products,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
      stats: {
        total,
        published: publishedCount,
        unpublished: unpublishedCount,
      },
    })
  } catch (error) {
    console.error('獲取商品列表失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '獲取商品列表失敗',
      },
      { status: 500 }
    )
  }
}

// PATCH - 批次更新商品狀態
export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { productIds, action } = body

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return NextResponse.json(
        { success: false, message: '請提供商品 ID 列表' },
        { status: 400 }
      )
    }

    if (!action || !['publish', 'unpublish'].includes(action)) {
      return NextResponse.json(
        { success: false, message: '無效的操作' },
        { status: 400 }
      )
    }

    // 批次更新
    const updateData: any = {
      published: action === 'publish',
      updatedAt: new Date(),
    }

    if (action === 'publish') {
      updateData.publishedAt = new Date()
    }

    const result = await prisma.product.updateMany({
      where: {
        id: { in: productIds },
      },
      data: updateData,
    })

    return NextResponse.json({
      success: true,
      message: `成功${action === 'publish' ? '上架' : '下架'} ${result.count} 個商品`,
      count: result.count,
    })
  } catch (error) {
    console.error('批次更新失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '批次更新失敗',
      },
      { status: 500 }
    )
  }
}

// DELETE - 批次刪除商品
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const idsParam = searchParams.get('ids')

    if (!idsParam) {
      return NextResponse.json(
        { success: false, message: '請提供商品 ID' },
        { status: 400 }
      )
    }

    const productIds = idsParam.split(',')

    const result = await prisma.product.deleteMany({
      where: {
        id: { in: productIds },
      },
    })

    return NextResponse.json({
      success: true,
      message: `成功刪除 ${result.count} 個商品`,
      count: result.count,
    })
  } catch (error) {
    console.error('批次刪除失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '批次刪除失敗',
      },
      { status: 500 }
    )
  }
}
