// 從資料庫獲取商品 API（支援評分與過濾）

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { scoreProduct } from '@/lib/scoring'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    // 查詢參數
    const category = searchParams.get('category')
    const style = searchParams.get('style')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const source = searchParams.get('source')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    // 房間尺寸（用於動態計算 sizeMatchScore）
    const roomWidth = searchParams.get('roomWidth')
    const roomHeight = searchParams.get('roomHeight')
    const roomDepth = searchParams.get('roomDepth')

    // 建立過濾條件
    const where: any = {}

    if (category) {
      where.category = { contains: category, mode: 'insensitive' }
    }

    if (style) {
      where.style = { contains: style, mode: 'insensitive' }
    }

    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(minPrice)
      if (maxPrice) where.price.lte = parseFloat(maxPrice)
    }

    if (source) {
      where.source = source
    }

    // 查詢商品
    const products = await prisma.product.findMany({
      where,
      take: limit,
      skip: offset,
      orderBy: [
        { popularityScore: 'desc' },
        { createdAt: 'desc' },
      ],
    })

    // 如果提供了房間尺寸，重新計算 sizeMatchScore
    let scoredProducts = products

    if (roomWidth && roomHeight) {
      scoredProducts = products.map(product => {
        const scores = scoreProduct({
          price: product.price,
          material: product.material || undefined,
          style: product.style || undefined,
          width: product.width || undefined,
          height: product.height || undefined,
          depth: product.depth || undefined,
          weight: product.weight || undefined,
          rating: product.rating || undefined,
          reviews: product.reviews || undefined,
          sold: product.sold || undefined,
          flatPack: product.flatPack || undefined,
          roomWidth: parseFloat(roomWidth),
          roomHeight: parseFloat(roomHeight),
          roomDepth: roomDepth ? parseFloat(roomDepth) : undefined,
        })

        return {
          ...product,
          sizeMatchScore: scores.sizeMatchScore,
          overallScore: scores.overallScore,
        }
      })

      // 按綜合評分重新排序
      scoredProducts.sort((a, b) => (b.overallScore || 0) - (a.overallScore || 0))
    }

    // 總數
    const total = await prisma.product.count({ where })

    return NextResponse.json({
      success: true,
      data: scoredProducts,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    })
  } catch (error) {
    console.error('獲取商品失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '獲取商品失敗',
      },
      { status: 500 }
    )
  }
}
