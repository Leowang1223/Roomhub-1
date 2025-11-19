// Cloudinary 圖片上傳與管理工具

import { v2 as cloudinary } from 'cloudinary'

// 配置 Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/**
 * 上傳圖片至 Cloudinary
 * @param file - base64 字串或檔案路徑
 * @param folder - Cloudinary 資料夾名稱
 * @returns Cloudinary 圖片 URL
 */
export async function uploadImage(
  file: string,
  folder: string = 'roomhub'
): Promise<string> {
  try {
    // 檢查 Cloudinary 配置
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      console.warn('Cloudinary 配置不完整，使用開發模式')
      throw new Error('Cloudinary 未配置')
    }

    console.log(`[Cloudinary] 開始上傳圖片到 ${folder}...`)

    const result = await cloudinary.uploader.upload(file, {
      folder,
      resource_type: 'image',
      transformation: [
        { quality: 'auto', fetch_format: 'auto' },
      ],
    })

    console.log(`[Cloudinary] 上傳成功: ${result.secure_url}`)
    return result.secure_url
  } catch (error) {
    console.error('Cloudinary upload error:', error)

    // 提供更詳細的錯誤資訊
    if (error instanceof Error) {
      throw new Error(`圖片上傳失敗: ${error.message}`)
    }

    throw new Error('圖片上傳失敗')
  }
}

/**
 * 上傳房間照片 (AI 設計用)
 * @param file - base64 字串
 * @returns Cloudinary 圖片 URL
 */
export async function uploadRoomPhoto(file: string): Promise<string> {
  try {
    return await uploadImage(file, 'roomhub/room-photos')
  } catch (error) {
    console.error('房間照片上傳失敗，使用 fallback URL:', error)

    // 開發模式：返回 placeholder 圖片
    if (process.env.NODE_ENV === 'development') {
      return 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop'
    }

    throw error
  }
}

/**
 * 上傳 AI 生成的設計圖
 * @param file - base64 字串
 * @returns Cloudinary 圖片 URL
 */
export async function uploadDesignResult(file: string): Promise<string> {
  return uploadImage(file, 'roomhub/ai-designs')
}

/**
 * 刪除圖片
 * @param publicId - Cloudinary public ID
 */
export async function deleteImage(publicId: string): Promise<void> {
  try {
    await cloudinary.uploader.destroy(publicId)
  } catch (error) {
    console.error('Cloudinary delete error:', error)
    throw new Error('圖片刪除失敗')
  }
}

/**
 * 從 URL 取得 public ID
 * @param url - Cloudinary URL
 * @returns public ID
 */
export function getPublicIdFromUrl(url: string): string {
  const parts = url.split('/')
  const filename = parts[parts.length - 1]
  return filename.split('.')[0]
}

export default cloudinary
