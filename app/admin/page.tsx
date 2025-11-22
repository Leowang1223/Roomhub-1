'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 載入統計資訊
    fetch('/api/scraper')
      .then(res => res.json())
      .then(data => {
        setStats(data.stats);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">🔧 管理後台</h1>
            <Link
              href="/"
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
            >
              ← 返回首頁
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 統計卡片 */}
        {stats && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-bold text-blue-900 mb-2">📊 資料庫統計</h2>
            <div className="text-blue-700">
              <p>IKEA 產品數量: {stats.ikeaProducts} 筆</p>
            </div>
          </div>
        )}

        {/* 功能導航 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 產品管理 */}
          <Link href="/admin/products">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-blue-500">
              <div className="text-5xl mb-4">📦</div>
              <h2 className="text-2xl font-bold mb-2">產品管理</h2>
              <p className="text-gray-600">
                管理所有產品資料，包括新增、編輯、刪除產品
              </p>
              <div className="mt-4 flex items-center text-blue-600 font-medium">
                進入管理 
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>

          {/* 爬蟲系統 */}
          <Link href="/admin/scraper">
            <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-green-500">
              <div className="text-5xl mb-4">🕷️</div>
              <h2 className="text-2xl font-bold mb-2">爬蟲系統</h2>
              <p className="text-gray-600">
                從 IKEA 等網站自動爬取產品資料並匯入資料庫
              </p>
              <div className="mt-4 flex items-center text-green-600 font-medium">
                啟動爬蟲
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        {/* 系統資訊 */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">ℹ️ 系統資訊</h2>
          <div className="space-y-2 text-gray-700">
            <p>• <strong>爬蟲引擎:</strong> Playwright + Cheerio</p>
            <p>• <strong>資料庫:</strong> PostgreSQL + Prisma ORM</p>
            <p>• <strong>支援來源:</strong> IKEA Taiwan</p>
            <p>• <strong>反偵測機制:</strong> ✅ 已啟用</p>
          </div>
        </div>

        {/* 使用說明 */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-bold text-yellow-900 mb-2">⚠️ 使用注意事項</h3>
          <ul className="text-yellow-800 text-sm space-y-1">
            <li>• 爬蟲過程可能需要 1-3 分鐘，請耐心等待</li>
            <li>• 建議在非尖峰時段執行，避免影響網站伺服器</li>
            <li>• 爬取的資料會自動去重，不會產生重複產品</li>
            <li>• 首次使用請確保已安裝 Playwright 瀏覽器</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
