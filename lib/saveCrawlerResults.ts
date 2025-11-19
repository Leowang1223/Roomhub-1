// 儲存爬蟲結果到資料庫

import { prisma } from './prisma'
import { scoreProduct } from './scoring'
import type { CrawlerProduct, CrawlerResult } from '@/types/crawler'

/**
 * 將爬蟲商品資料儲存到資料庫
 */
export async function saveCrawlerProducts(
  products: CrawlerProduct[],
  source: string
): Promise<{ created: number; updated: number; failed: number }> {
  let created = 0
  let updated = 0
  let failed = 0

  for (const product of products) {
    try {
      // 計算 AI 評分
      const scores = scoreProduct({
        price: product.price,
        material: product.material,
        style: product.style,
        width: product.width,
        height: product.height,
        depth: product.depth,
        weight: product.weight,
        rating: product.rating,
        reviews: product.reviews,
        sold: product.sold,
        flatPack: product.flatPack,
      })

      // 檢查是否已存在（根據 externalUrl）
      const existing = await prisma.product.findFirst({
        where: {
          externalUrl: product.externalUrl,
        },
      })

      const data = {
        title: product.title,
        price: product.price,
        currency: product.currency,
        material: product.material,
        style: product.style,
        width: product.width,
        height: product.height,
        depth: product.depth,
        weight: product.weight,
        images: JSON.stringify(product.images),
        category: product.category,
        tags: product.tags ? JSON.stringify(product.tags) : null,
        rating: product.rating,
        reviews: product.reviews,
        sold: product.sold,
        shipTo: product.shipTo ? JSON.stringify(product.shipTo) : null,
        flatPack: product.flatPack,
        warranty: product.warranty,
        externalUrl: product.externalUrl,
        source: product.source,
        popularityScore: scores.popularityScore,
        durabilityRisk: scores.durabilityRisk,
        shippingRisk: scores.shippingRisk,
        sizeMatchScore: 0, // 預設為 0，會在 AI 設計時動態計算
      }

      if (existing) {
        // 更新現有商品
        await prisma.product.update({
          where: { id: existing.id },
          data,
        })
        updated++
      } else {
        // 新增商品
        await prisma.product.create({
          data,
        })
        created++
      }
    } catch (error) {
      console.error(`儲存商品失敗: ${product.title}`, error)
      failed++
    }
  }

  return { created, updated, failed }
}

/**
 * 記錄爬蟲任務
 */
export async function logCrawlerJob(
  source: string,
  status: 'pending' | 'running' | 'completed' | 'failed',
  data?: {
    productsFound?: number
    errorMessage?: string
  }
): Promise<string> {
  const job = await prisma.crawlerJob.create({
    data: {
      source,
      status,
      startedAt: status === 'running' ? new Date() : undefined,
      completedAt: status === 'completed' || status === 'failed' ? new Date() : undefined,
      productsFound: data?.productsFound,
      errorMessage: data?.errorMessage,
    },
  })

  return job.id
}

/**
 * 更新爬蟲任務狀態
 */
export async function updateCrawlerJob(
  jobId: string,
  status: 'running' | 'completed' | 'failed',
  data?: {
    productsFound?: number
    errorMessage?: string
  }
): Promise<void> {
  await prisma.crawlerJob.update({
    where: { id: jobId },
    data: {
      status,
      startedAt: status === 'running' ? new Date() : undefined,
      completedAt: status === 'completed' || status === 'failed' ? new Date() : undefined,
      productsFound: data?.productsFound,
      errorMessage: data?.errorMessage,
    },
  })
}

/**
 * 執行完整的爬蟲流程並儲存結果
 */
export async function runCrawlerAndSave(
  crawlerManager: any,
  source: string
): Promise<{
  success: boolean
  jobId: string
  result?: CrawlerResult
  stats?: { created: number; updated: number; failed: number }
  error?: string
}> {
  // 建立爬蟲任務記錄
  const jobId = await logCrawlerJob(source, 'pending')

  try {
    // 更新狀態為執行中
    await updateCrawlerJob(jobId, 'running')

    // 執行爬蟲
    const result = await crawlerManager.runCrawler(source)

    if (!result.success || result.products.length === 0) {
      await updateCrawlerJob(jobId, 'failed', {
        errorMessage: result.errors?.join(', ') || '未找到商品',
      })

      return {
        success: false,
        jobId,
        error: result.errors?.join(', ') || '未找到商品',
      }
    }

    // 儲存商品到資料庫
    const stats = await saveCrawlerProducts(result.products, source)

    // 更新任務狀態為完成
    await updateCrawlerJob(jobId, 'completed', {
      productsFound: result.productsFound,
    })

    return {
      success: true,
      jobId,
      result,
      stats,
    }
  } catch (error: any) {
    console.error(`爬蟲執行失敗 [${source}]:`, error)

    await updateCrawlerJob(jobId, 'failed', {
      errorMessage: error.message,
    })

    return {
      success: false,
      jobId,
      error: error.message,
    }
  }
}
