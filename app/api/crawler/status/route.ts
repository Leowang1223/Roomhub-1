// 查詢爬蟲狀態 API

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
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

    const { searchParams } = new URL(request.url)
    const jobId = searchParams.get('jobId')
    const source = searchParams.get('source')
    const limit = parseInt(searchParams.get('limit') || '10')

    // 查詢單一任務
    if (jobId) {
      const job = await prisma.crawlerJob.findUnique({
        where: { id: jobId },
      })

      if (!job) {
        return NextResponse.json(
          { success: false, message: '找不到爬蟲任務' },
          { status: 404 }
        )
      }

      return NextResponse.json({
        success: true,
        job,
      })
    }

    // 查詢多個任務
    const jobs = await prisma.crawlerJob.findMany({
      where: source ? { source } : undefined,
      orderBy: { createdAt: 'desc' },
      take: limit,
    })

    // 統計資訊
    const stats = await prisma.crawlerJob.groupBy({
      by: ['source', 'status'],
      _count: true,
    })

    // 總商品數
    const totalProducts = await prisma.product.count()

    return NextResponse.json({
      success: true,
      jobs,
      stats,
      totalProducts,
    })
  } catch (error) {
    console.error('查詢爬蟲狀態失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '查詢失敗',
      },
      { status: 500 }
    )
  }
}
