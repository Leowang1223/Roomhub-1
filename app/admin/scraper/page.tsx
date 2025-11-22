'use client';

import { useState } from 'react';
import Link from 'next/link';

interface ScrapeResult {
  success: boolean;
  message: string;
  count?: number;
  products?: any[];
  error?: string;
}

const CATEGORIES = [
  { id: 'living-room', label: '客廳家具', icon: '🛋️' },
  { id: 'bedroom', label: '臥室家具', icon: '🛏️' },
  { id: 'dining', label: '餐廳家具', icon: '🍽️' },
  { id: 'workspace', label: '辦公家具', icon: '💼' },
  { id: 'storage', label: '收納家具', icon: '📦' },
];

export default function ScraperPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['bedroom']);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ScrapeResult | null>(null);
  const [saveToDB, setSaveToDB] = useState(true);
  const [progress, setProgress] = useState('');

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleScrape = async () => {
    if (selectedCategories.length === 0) {
      setResults({ success: false, message: '請至少選擇一個分類', error: '未選擇分類' });
      return;
    }

    setLoading(true);
    setResults(null);
    setProgress('🔄 正在連接 IKEA 網站...');

    try {
      const response = await fetch('/api/scraper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          categories: selectedCategories,
          saveToDB,
          source: 'ikea'
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || '爬取失敗');
      }

      setResults(data);
      setProgress('');
    } catch (err: any) {
      setResults({
        success: false,
        message: '爬取失敗',
        error: err.message || '發生未知錯誤'
      });
      setProgress('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">🕷️ IKEA 爬蟲系統</h1>
            <Link
              href="/admin"
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
            >
              ← 返回管理面板
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 設定區 */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">選擇爬取分類</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryToggle(category.id)}
                disabled={loading}
                className={`p-4 rounded-lg border-2 transition ${
                  selectedCategories.includes(category.id)
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300'
                } ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="text-3xl mb-2">{category.icon}</div>
                <div className="font-medium text-sm">{category.label}</div>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 mb-6">
            <input
              type="checkbox"
              id="saveToDB"
              checked={saveToDB}
              onChange={(e) => setSaveToDB(e.target.checked)}
              disabled={loading}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label htmlFor="saveToDB" className="text-sm font-medium text-gray-700">
              自動儲存到資料庫
            </label>
          </div>

          {results && !results.success && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              <div className="font-semibold">❌ {results.message}</div>
              {results.error && (
                <div className="text-sm mt-1 opacity-80">{results.error}</div>
              )}
            </div>
          )}

          {results && results.success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
              <div className="font-semibold">✅ {results.message}</div>
              <div className="text-sm mt-1">成功爬取 {results.count} 個產品</div>
            </div>
          )}

          {progress && (
            <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-4">
              {progress}
            </div>
          )}

          <button
            onClick={handleScrape}
            disabled={loading || selectedCategories.length === 0}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-medium text-lg"
          >
            {loading ? '🔄 爬取中... (預計需要 1-3 分鐘)' : '🚀 開始爬取'}
          </button>

          <div className="mt-4 text-sm text-gray-500 space-y-1">
            <p>⏱️ 爬取時間視網路狀況而定，請耐心等待</p>
            <p>🔒 使用完整的反偵測機制，模擬真實瀏覽器行為</p>
            <p>📊 每個分類最多爬取 50 個產品</p>
          </div>
        </div>

        {/* 結果區 */}
        {results?.products && results.products.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold mb-4">
              爬取結果預覽 ({results.products.length} 筆)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {results.products.slice(0, 12).map((product: any, index: number) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-lg transition">
                  {product.images?.[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-48 object-cover rounded mb-3"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/placeholder.jpg';
                      }}
                    />
                  )}
                  <h4 className="font-semibold text-sm mb-2 line-clamp-2">
                    {product.title}
                  </h4>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-blue-600">
                      {product.currency} ${product.price}
                    </span>
                  </div>
                  {product.dimensions && (
                    <div className="text-xs text-gray-500 mb-2">
                      📏 {product.dimensions}
                    </div>
                  )}
                  {product.category && (
                    <span className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                      {product.category}
                    </span>
                  )}
                </div>
              ))}
            </div>
            {results.products.length > 12 && (
              <div className="mt-4 text-center text-gray-500 text-sm">
                還有 {results.products.length - 12} 個產品未顯示
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
