'use client'

// AI 設計師頁面 - 完整功能版

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import ImageUploader from '@/components/ImageUploader'
import DesignViewer from '@/components/DesignViewer'
import { useCart } from '@/contexts/CartContext'
import type { AIDesignResult } from '@/types/ai-designer'

const designStyles = [
  { id: 'modern', name: '現代簡約', icon: '🏢', desc: '簡潔線條、中性色調' },
  { id: 'nordic', name: '北歐風', icon: '🌲', desc: '自然材質、明亮舒適' },
  { id: 'industrial', name: '工業風', icon: '⚙️', desc: '原始質感、金屬元素' },
  { id: 'japanese', name: '日式', icon: '🎋', desc: '禪意簡約、自然和諧' },
  { id: 'chinese', name: '新中式', icon: '🏮', desc: '傳統融合、優雅大器' },
  { id: 'american', name: '美式鄉村', icon: '🏡', desc: '溫馨自然、復古懷舊' },
]

const spaceTypes = [
  '客廳', '臥室', '書房', '餐廳', '廚房', '兒童房', '工作室', '其他'
]

export default function AIDesignerPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const { addToCart } = useCart()

  // 表單狀態
  const [roomPhoto, setRoomPhoto] = useState<{ file: File; preview: string } | null>(null)
  const [style, setStyle] = useState('modern')
  const [customStyle, setCustomStyle] = useState('')
  const [colors, setColors] = useState<string[]>([])
  const [customColor, setCustomColor] = useState('')
  const [budgetMin, setBudgetMin] = useState(10000)
  const [budgetMax, setBudgetMax] = useState(50000)
  const [spaceUsage, setSpaceUsage] = useState('客廳')
  const [customSpace, setCustomSpace] = useState('')
  const [dimensions, setDimensions] = useState({ width: 400, height: 250, depth: 300 })

  // AI 生成狀態
  const [isGenerating, setIsGenerating] = useState(false)
  const [designResult, setDesignResult] = useState<AIDesignResult | null>(null)
  const [error, setError] = useState('')

  const handleImageSelect = (file: File, preview: string) => {
    setRoomPhoto({ file, preview })
  }

  const handleGenerate = async () => {
    if (!roomPhoto) {
      setError('請先上傳房間照片')
      return
    }

    if (status !== 'authenticated') {
      router.push('/auth/signin')
      return
    }

    setError('')
    setIsGenerating(true)

    try {
      // 轉換圖片為 base64
      const reader = new FileReader()
      reader.readAsDataURL(roomPhoto.file)

      reader.onload = async () => {
        const base64Image = reader.result as string

        const response = await fetch('/api/ai-designer/generate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            roomPhoto: base64Image,
            style: customStyle || style,
            colorPreferences: colors,
            budgetRange: { min: budgetMin, max: budgetMax },
            dimensions,
            spaceUsage: customSpace || spaceUsage,
          }),
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'AI 設計生成失敗')
        }

        setDesignResult(data.data)
      }

      reader.onerror = () => {
        throw new Error('圖片讀取失敗')
      }
    } catch (err: any) {
      setError(err.message || 'AI 設計生成失敗，請稍後再試')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleAddBundle = (variant: 'budget' | 'standard' | 'premium') => {
    if (!designResult) return

    const items = designResult.furnitureItems.map((item) => {
      const furniture = item.budgetAlternatives[variant]
      return furniture
    })

    items.forEach((item) => {
      if (item && 'id' in item) {
        addToCart({
          id: item.id,
          name: item.name,
          price: item.price,
          currency: item.currency,
          imageUrl: item.imageUrl,
          category: '',
          rating: 0,
          description: item.description || '',
          officialUrl: '',
        }, 1)
      }
    })

    alert(`已將${variant === 'budget' ? '經濟版' : variant === 'premium' ? '豪華版' : '標準版'}整套家具加入購物車`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI 智能室內設計
          </h1>
          <p className="text-lg text-gray-600">
            上傳房間照片，讓 AI 為您打造專屬設計方案
          </p>
        </div>

        {!designResult ? (
          <div className="max-w-4xl mx-auto">
            {/* 步驟 1: 上傳房間照片 */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white text-sm font-bold mr-3">
                  1
                </span>
                上傳房間照片
              </h2>

              <ImageUploader onImageSelect={handleImageSelect} />
            </div>

            {/* 步驟 2: 設定需求 */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white text-sm font-bold mr-3">
                  2
                </span>
                自訂需求
              </h2>

              <div className="space-y-6">
                {/* 風格選擇 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    設計風格
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {designStyles.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setStyle(s.id)}
                        className={`p-4 rounded-lg border-2 transition-all text-left ${
                          style === s.id
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <div className="text-2xl mb-2">{s.icon}</div>
                        <div className="font-semibold text-gray-900">{s.name}</div>
                        <div className="text-xs text-gray-500 mt-1">{s.desc}</div>
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={customStyle}
                    onChange={(e) => setCustomStyle(e.target.value)}
                    placeholder="或輸入自訂風格..."
                    className="mt-3 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                {/* 配色偏好 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    配色偏好
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {colors.map((color, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-sm"
                      >
                        {color}
                        <button
                          onClick={() => setColors(colors.filter((_, i) => i !== index))}
                          className="text-gray-500 hover:text-red-500"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customColor}
                      onChange={(e) => setCustomColor(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && customColor) {
                          setColors([...colors, customColor])
                          setCustomColor('')
                        }
                      }}
                      placeholder="輸入顏色並按 Enter（例如：白色、木質色）"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => {
                        if (customColor) {
                          setColors([...colors, customColor])
                          setCustomColor('')
                        }
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      添加
                    </button>
                  </div>
                </div>

                {/* 預算範圍 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    預算範圍：NT$ {budgetMin.toLocaleString()} - NT$ {budgetMax.toLocaleString()}
                  </label>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-600">最低預算</label>
                      <input
                        type="range"
                        min="5000"
                        max="100000"
                        step="5000"
                        value={budgetMin}
                        onChange={(e) => setBudgetMin(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">最高預算</label>
                      <input
                        type="range"
                        min="10000"
                        max="200000"
                        step="5000"
                        value={budgetMax}
                        onChange={(e) => setBudgetMax(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* 空間用途 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    空間用途
                  </label>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {spaceTypes.map((space) => (
                      <button
                        key={space}
                        onClick={() => setSpaceUsage(space)}
                        className={`px-4 py-2 rounded-lg border-2 transition-all ${
                          spaceUsage === space
                            ? 'border-orange-500 bg-orange-50 text-orange-700 font-semibold'
                            : 'border-gray-200 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {space}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={customSpace}
                    onChange={(e) => setCustomSpace(e.target.value)}
                    placeholder="或輸入其他空間用途..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>

                {/* 真實尺寸 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    真實空間尺寸（公分）
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-gray-600">長度</label>
                      <input
                        type="number"
                        value={dimensions.width}
                        onChange={(e) => setDimensions({ ...dimensions, width: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">寬度</label>
                      <input
                        type="number"
                        value={dimensions.depth}
                        onChange={(e) => setDimensions({ ...dimensions, depth: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">高度</label>
                      <input
                        type="number"
                        value={dimensions.height}
                        onChange={(e) => setDimensions({ ...dimensions, height: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 錯誤訊息 */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* 生成按鈕 */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !roomPhoto}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-lg hover:shadow-xl disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  AI 設計生成中...
                </span>
              ) : (
                '🎨 開始生成設計方案'
              )}
            </button>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            {/* 顯示設計結果 */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                ✨ 您的專屬設計方案
              </h2>
              <button
                onClick={() => {
                  setDesignResult(null)
                  setRoomPhoto(null)
                }}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                重新生成
              </button>
            </div>

            <DesignViewer
              result={designResult}
              onAddBundle={handleAddBundle}
            />
          </div>
        )}
      </main>
    </div>
  )
}
