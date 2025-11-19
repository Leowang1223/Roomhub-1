// 手動觸發爬蟲 API

import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
import { crawlerManager } from '@/lib/crawler/CrawlerManager'
import { runCrawlerAndSave } from '@/lib/saveCrawlerResults'

export async function POST(request: NextRequest) {
  try {
    // 檢查用戶是否為管理員（可選：添加管理員權限檢查）
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, message: '請先登入' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { source, category } = body

    if (!source) {
      return NextResponse.json(
        { success: false, message: '請指定爬蟲來源' },
        { status: 400 }
      )
    }

    // 檢查爬蟲是否存在
    const availableCrawlers = crawlerManager.getAvailableCrawlers()
    if (!availableCrawlers.includes(source)) {
      return NextResponse.json(
        {
          success: false,
          message: `找不到爬蟲: ${source}`,
          availableCrawlers,
        },
        { status: 400 }
      )
    }

    console.log(`[API] 開始執行 ${source} 爬蟲...`)

    // 執行爬蟲並儲存結果
    const result = await runCrawlerAndSave(crawlerManager, source)

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.error || '爬蟲執行失敗',
          jobId: result.jobId,
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: '爬蟲執行成功',
      jobId: result.jobId,
      stats: result.stats,
      productsFound: result.result?.productsFound,
    })
  } catch (error) {
    console.error('爬蟲 API 執行失敗:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '爬蟲執行失敗',
      },
      { status: 500 }
    )
  }
}

// GET 方法：獲取可用的爬蟲列表
export async function GET() {
  try {
    const availableCrawlers = crawlerManager.getAvailableCrawlers()

    return NextResponse.json({
      success: true,
      crawlers: availableCrawlers,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '獲取爬蟲列表失敗',
      },
      { status: 500 }
    )
  }
}
