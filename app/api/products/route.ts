import { NextResponse } from 'next/server'
import { ProductStatus } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { toFurniture } from '@/lib/serializers/product'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    const statusParam = searchParams.get('status')
    const category = searchParams.get('category')
    const tag = searchParams.get('tag')
    const search = searchParams.get('search')
    const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10), 200)

    const where: any = {}

    if (statusParam && statusParam !== 'all') {
      where.status = statusParam.toUpperCase() as ProductStatus
    } else {
      where.status = ProductStatus.APPROVED
    }

    if (category && category !== 'all') {
      where.category = { equals: category, mode: 'insensitive' }
    }

    if (tag && tag !== 'all') {
      where.styleTags = { has: tag }
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } },
        { vendor: { name: { contains: search, mode: 'insensitive' } } },
      ]
    }

    const products = await prisma.product.findMany({
      where,
      take: limit,
      orderBy: [
        { updatedAt: 'desc' },
        { createdAt: 'desc' },
      ],
      include: {
        vendor: true,
        images: true,
      },
    })

    return NextResponse.json({
      success: true,
      data: products.map(toFurniture),
      meta: {
        total: products.length,
        filters: {
          status: where.status,
          category,
          tag,
          search,
        },
      },
    })
  } catch (error) {
    console.error('Failed to load products:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'FAILED_TO_LOAD_PRODUCTS',
        message: error instanceof Error ? error.message : '無法載入商品',
      },
      { status: 500 }
    )
  }
}
