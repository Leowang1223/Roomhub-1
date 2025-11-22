// 商品管理 API - 批次操作與查詢

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'
import { ProductStatus } from '@prisma/client'

// 生成唯一的 slug
function generateSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-|-$/g, '')
  const timestamp = Date.now().toString(36)
  return `${base}-${timestamp}`
}

// POST - 新增商品
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const {
      title,
      description,
      price,
      currency = 'TWD',
      category,
      material,
      style,
      tags = [],
      widthCm,
      heightCm,
      depthCm,
      weightKg,
      images = [],
      rating = 4.5,
      reviews = 0,
      sold = 0,
      shipTo,
      flatPack = false,
      warranty,
      externalUrl,
      publish = false,
    } = body

    // 驗證必填欄位
    if (!title?.trim()) {
      return NextResponse.json(
        { success: false, message: '請輸入商品標題' },
        { status: 400 }
      )
    }

    if (!price || price <= 0) {
      return NextResponse.json(
        { success: false, message: '請輸入有效的價格' },
        { status: 400 }
      )
    }

    if (!category?.trim()) {
      return NextResponse.json(
        { success: false, message: '請選擇商品分類' },
        { status: 400 }
      )
    }

    if (!images || images.length === 0) {
      return NextResponse.json(
        { success: false, message: '請至少添加一張商品圖片' },
        { status: 400 }
      )
    }

    // 確保有預設的 Vendor（手動上傳）
    let vendor = await prisma.vendor.findFirst({
      where: { name: 'manual' }
    })

    if (!vendor) {
      vendor = await prisma.vendor.create({
        data: {
          name: 'manual',
          website: null,
        }
      })
    }

    // 建立商品
    const product = await prisma.product.create({
      data: {
        vendorId: vendor.id,
        title: title.trim(),
        slug: generateSlug(title),
        description: description?.trim() || null,
        price: Math.round(price), // 價格以整數儲存
        currency,
        category: category.trim(),
        material: material?.trim() || null,
        styleTags: tags,
        widthCm: widthCm || null,
        heightCm: heightCm || null,
        depthCm: depthCm || null,
        weightKg: weightKg || null,
        mainImageUrl: images[0],
        imagesJson: JSON.stringify(images),
        rating: rating || 4.5,
        reviews: reviews || 0,
        sold: sold || 0,
        shipTo: shipTo?.trim() || null,
        flatPack: flatPack || false,
        warranty: warranty?.trim() || null,
        officialUrl: externalUrl?.trim() || null,
        source: 'manual',
        status: publish ? ProductStatus.APPROVED : ProductStatus.DRAFT,
        publishedAt: publish ? new Date() : null,
      },
    })

    // 建立 ProductImage 記錄
    if (images.length > 0) {
      await prisma.productImage.createMany({
        data: images.map((url: string, index: number) => ({
          productId: product.id,
          url,
          isPrimary: index === 0,
          sortOrder: index,
        }))
      })
    }

    return NextResponse.json({
      success: true,
      message: publish ? '商品已新增並上架' : '商品已儲存為草稿',
      data: product,
    })
  } catch (error) {
    console.error('新增商品失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '新增商品失敗',
      },
      { status: 500 }
    )
  }
}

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
    const status = searchParams.get('status') // 'APPROVED', 'DRAFT', 'HIDDEN', 或 null（全部）
    const source = searchParams.get('source')
    const search = searchParams.get('search')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    // 建立查詢條件
    const where: any = {}

    if (status) {
      where.status = status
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
    const approvedCount = await prisma.product.count({ where: { status: 'APPROVED' } })
    const draftCount = await prisma.product.count({ where: { status: 'DRAFT' } })
    const hiddenCount = await prisma.product.count({ where: { status: 'HIDDEN' } })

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
        approved: approvedCount,
        draft: draftCount,
        hidden: hiddenCount,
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

    if (!action || !['publish', 'unpublish', 'delete'].includes(action)) {
      return NextResponse.json(
        { success: false, message: '無效的操作' },
        { status: 400 }
      )
    }

    // 刪除操作
    if (action === 'delete') {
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
    }

    // 上架/下架操作
    const updateData: any = {
      status: action === 'publish' ? ProductStatus.APPROVED : ProductStatus.HIDDEN,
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

    const productIds = idsParam.split(',').map(id => parseInt(id))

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
