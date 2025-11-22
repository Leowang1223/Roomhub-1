import { NextRequest, NextResponse } from 'next/server';
import { IkeaCrawler } from '@/lib/crawler/IkeaCrawler';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      categories = ['bedroom'], 
      saveToDB = false,
      source = 'ikea'
    } = body;

    console.log(`[API] 開始爬取 ${source.toUpperCase()}`);
    console.log(`[API] 分類: ${categories.join(', ')}`);
    console.log(`[API] 儲存到資料庫: ${saveToDB ? '是' : '否'}`);

    // 初始化爬蟲
    let crawler: IkeaCrawler;
    if (source === 'ikea') {
      crawler = new IkeaCrawler();
    } else {
      return NextResponse.json(
        { 
          success: false, 
          message: '不支援的爬蟲來源',
          error: `未知來源: ${source}`
        },
        { status: 400 }
      );
    }

    // 執行爬取（會自動關閉瀏覽器）
    const results = await crawler.crawl(categories.length > 0 ? categories[0] : undefined);

    console.log(`[API] 爬取完成`);
    console.log(`[API] 成功: ${results.productsFound} 個`);
    console.log(`[API] 失敗: ${results.errors?.length || 0} 個`);

    // 儲存到資料庫
    let savedCount = 0;
    if (saveToDB && results.products.length > 0) {
      console.log('[API] 正在儲存到資料庫...');

      // 先確保有預設 Vendor
      let vendor = await prisma.vendor.findFirst({
        where: { name: 'IKEA Taiwan' }
      });

      if (!vendor) {
        vendor = await prisma.vendor.create({
          data: {
            name: 'IKEA Taiwan',
            website: 'https://www.ikea.com.tw',
          }
        });
      }
      
      for (const product of results.products) {
        try {
          // 檢查是否已存在（根據 source + title）
          const existing = await prisma.product.findFirst({
            where: { 
              source: product.source,
              title: product.title
            }
          });

          if (existing) {
            console.log(`[API] 產品已存在，跳過: ${product.title}`);
            continue;
          }

          // 建立新產品
          await prisma.product.create({
            data: {
              vendorId: vendor.id,
              title: product.title,
              slug: generateSlug(product.title),
              description: `${product.material ? `材質: ${product.material}. ` : ''}${product.width && product.height ? `尺寸: ${product.width}x${product.height}${product.depth ? 'x' + product.depth : ''}cm. ` : ''}來自 ${product.source.toUpperCase()}`,
              price: Math.round(product.price),
              currency: product.currency || 'TWD',
              mainImageUrl: product.images[0] || '/placeholder.jpg',
              category: mapCategory(product.category || 'furniture'),
              material: product.material,
              styleTags: product.style ? [product.style] : [],
              widthCm: product.width,
              heightCm: product.height,
              depthCm: product.depth,
              tags: product.tags?.join(',') || '',
              rating: product.rating,
              reviews: product.reviews,
              source: product.source || 'ikea',
              flatPack: product.flatPack || true,
              officialUrl: product.externalUrl,
              status: 'APPROVED',
              publishedAt: new Date(),
              images: {
                create: product.images.slice(0, 5).map((url, index) => ({
                  url,
                  altText: product.title,
                  isPrimary: index === 0,
                }))
              }
            },
          });
          
          savedCount++;
          console.log(`[API] 已儲存: ${product.title}`);
        } catch (error: any) {
          console.error(`[API] 儲存失敗: ${product.title}`, error.message);
        }
      }

      console.log(`[API] 儲存完成: ${savedCount}/${results.products.length}`);
    }

    // 返回結果
    return NextResponse.json({
      success: results.success,
      message: saveToDB 
        ? `成功爬取 ${results.productsFound} 個產品，已儲存 ${savedCount} 個到資料庫`
        : `成功爬取 ${results.productsFound} 個產品`,
      count: results.productsFound,
      saved: saveToDB ? savedCount : 0,
      products: results.products.slice(0, 20), // 只回傳前 20 個作為預覽
      errors: results.errors && results.errors.length > 0 ? results.errors.slice(0, 5) : undefined,
      stats: {
        totalProducts: results.productsFound,
        totalErrors: results.errors?.length || 0,
        savedToDB: savedCount,
      }
    });

  } catch (error: any) {
    console.error('[API] 爬蟲錯誤:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: '爬取失敗',
        error: error.message || '發生未知錯誤',
        details: error.stack ? error.stack.split('\n').slice(0, 3).join('\n') : undefined
      },
      { status: 500 }
    );
  }
}

// 輔助函數：生成 slug
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[\u4e00-\u9fa5]/g, '') // 移除中文字元
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 50) || `product-${Date.now()}`;
}

// 輔助函數：映射分類
function mapCategory(category: string): string {
  const categoryMap: { [key: string]: string } = {
    'living-room': 'sofas',
    'bedroom': 'beds',
    'dining': 'tables',
    'workspace': 'chairs',
    'storage': 'storage',
    'sofas': 'sofas',
    'beds': 'beds',
    'tables': 'tables',
    'chairs': 'chairs',
  };

  return categoryMap[category.toLowerCase()] || 'furniture';
}

// GET 方法 - 查詢爬蟲狀態
export async function GET() {
  try {
    const count = await prisma.product.count({
      where: { source: 'ikea' }
    });

    return NextResponse.json({
      success: true,
      message: '爬蟲 API 運作正常',
      stats: {
        ikeaProducts: count,
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: '資料庫連線失敗',
        error: error.message
      },
      { status: 500 }
    );
  }
}
