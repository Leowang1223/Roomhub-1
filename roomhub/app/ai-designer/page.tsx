'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import axios from 'axios';
import Navbar from '@/components/Navbar';
import { Furniture } from '@/types/furniture';
import Image from 'next/image';

const designStyles = [
  { id: 'modern', name: '現代簡約', icon: '🏢' },
  { id: 'nordic', name: '北歐風', icon: '🌲' },
  { id: 'industrial', name: '工業風', icon: '⚙️' },
  { id: 'japanese', name: '日式', icon: '🎋' },
  { id: 'chinese', name: '新中式', icon: '🏮' },
  { id: 'american', name: '美式鄉村', icon: '🏡' },
];

type RoomType = '客廳' | '臥室' | '餐廳' | '工作區' | '廚房';
const ROOM_OPTIONS: RoomType[] = ['客廳', '臥室', '餐廳', '工作區', '廚房'];

const STYLE_OPTIONS = [
  { id: 'nordic', name: '北歐', icon: '🌲' },
  { id: 'muji', name: '日系無印', icon: '🎋' },
  { id: 'modern', name: '現代簡約', icon: '🏢' },
  { id: 'industrial', name: '工業風', icon: '⚙️' },
  { id: 'luxury', name: '奢華', icon: '💎' },
  { id: 'japandi', name: 'Japandi', icon: '🍃' },
];

const SPECIAL_OPTIONS = [
  { id: 'storage', name: '收納多', icon: '📦' },
  { id: 'pet', name: '養貓', icon: '🐱' },
  { id: 'entertainment', name: '影音娛樂', icon: '🎬' },
];

function AIDesignerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Mode: 'quick' (furniture selection) or 'pro' (AI Model)
  const [mode, setMode] = useState<'quick' | 'pro'>('quick');

  // Quick mode states
  const [furnitureList, setFurnitureList] = useState<Furniture[]>([]);
  const [selectedFurniture, setSelectedFurniture] = useState<Furniture[]>([]);
  const [designStyle, setDesignStyle] = useState('modern');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [showFurnitureSelector, setShowFurnitureSelector] = useState(false);

  // Pro mode (AI Model) states
  const [roomType, setRoomType] = useState<RoomType>('客廳');
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['現代簡約']);
  const [sizePing, setSizePing] = useState<number>(20);
  const [budget, setBudget] = useState<number>(50);
  const [primaryColor, setPrimaryColor] = useState<string>('#A0AEC0');
  const [bannedColors, setBannedColors] = useState<string>('紅色, 紫色');
  const [specialReqs, setSpecialReqs] = useState<string[]>(['收納多']);
  const [aiImageUrl, setAiImageUrl] = useState<string>('');
  const [error, setError] = useState<string>('');

  const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000';

  // Load furniture data and filter selected furniture
  useEffect(() => {
    const selectedIds = searchParams.get('selected')?.split(',').map(Number) || [];

    fetch('/furniture.json')
      .then((res) => res.json())
      .then((data: Furniture[]) => {
        setFurnitureList(data);
        const selected = data.filter((item) => selectedIds.includes(item.id));
        setSelectedFurniture(selected);
      })
      .catch((error) => {
        console.error('Failed to load furniture data:', error);
      });
  }, [searchParams]);

  // Simulate AI design generation
  const handleGenerate = () => {
    if (selectedFurniture.length === 0) {
      alert('Please select at least one piece of furniture');
      return;
    }
    setIsGenerating(true);
    // Simulate API request delay
    setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
    }, 2500);
  };

  // Toggle furniture selection
  const handleToggleFurniture = (furniture: Furniture) => {
    const isSelected = selectedFurniture.some((item) => item.id === furniture.id);
    if (isSelected) {
      setSelectedFurniture(selectedFurniture.filter((item) => item.id !== furniture.id));
    } else {
      setSelectedFurniture([...selectedFurniture, furniture]);
    }
    setHasGenerated(false);
  };

  // Remove furniture
  const handleRemoveFurniture = (id: number) => {
    const updated = selectedFurniture.filter((item) => item.id !== id);
    setSelectedFurniture(updated);
    setHasGenerated(false);
  };

  // AI Model (Pro mode) handlers
  const handleStyleToggle = (styleName: string) => {
    setSelectedStyles((prev) =>
      prev.includes(styleName)
        ? prev.filter((s) => s !== styleName)
        : [...prev, styleName]
    );
  };

  const handleSpecialToggle = (reqName: string) => {
    setSpecialReqs((prev) =>
      prev.includes(reqName)
        ? prev.filter((r) => r !== reqName)
        : [...prev, reqName]
    );
  };

  const handleAIModelGenerate = async () => {
    if (selectedStyles.length === 0) {
      setError('請至少選擇一種設計風格');
      return;
    }

    setIsGenerating(true);
    setError('');
    setAiImageUrl('');

    try {
      const payload = {
        room_type: roomType,
        styles: selectedStyles,
        size_ping: sizePing,
        budget_scale: budget,
        primary_color: primaryColor,
        banned_colors: bannedColors,
        special_requirements: specialReqs,
      };

      const res = await axios.post(`${API_BASE}/generate-interior`, payload, {
        headers: { 'Content-Type': 'application/json' },
      });

      setAiImageUrl(res.data.image_url);
      setHasGenerated(true);
    } catch (err: any) {
      setError(err?.response?.data?.detail ?? '生成失敗，請稍後再試。');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            AI Smart Interior Design
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Select your favorite furniture and let AI create the perfect room design for you
          </p>

          {/* Mode Toggle Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => {
                setMode('quick');
                setHasGenerated(false);
              }}
              className={`
                px-8 py-3 rounded-xl font-bold text-base transition-all duration-200
                ${
                  mode === 'quick'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400'
                }
              `}
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                快速模式
              </span>
            </button>
            <button
              onClick={() => {
                setMode('pro');
                setHasGenerated(false);
                setError('');
              }}
              className={`
                px-8 py-3 rounded-xl font-bold text-base transition-all duration-200
                ${
                  mode === 'pro'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-gray-400'
                }
              `}
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
                AI Model 專業模式
              </span>
            </button>
          </div>
        </div>

        {/* Quick Mode - Original Furniture Selection */}
        {mode === 'quick' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Panel - Style & Furniture Selection */}
            <div className="lg:col-span-1 space-y-6">
            {/* Style Selection */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                Design Style
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {designStyles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => {
                      setDesignStyle(style.id);
                      setHasGenerated(false);
                    }}
                    className={`
                      p-4 rounded-lg border-2 transition-all duration-200 text-center
                      ${
                        designStyle === style.id
                          ? 'border-gray-900 bg-gray-900 text-white shadow-lg'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                      }
                    `}
                  >
                    <div className="text-3xl mb-2">{style.icon}</div>
                    <div className="text-sm font-medium">{style.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Furniture */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  Selected Furniture
                </h2>
                <span className="px-3 py-1 bg-gray-900 text-white rounded-full text-sm font-bold">
                  {selectedFurniture.length}
                </span>
              </div>

              {selectedFurniture.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="text-gray-500 text-sm mb-4">No furniture selected</p>
                  <button
                    onClick={() => setShowFurnitureSelector(!showFurnitureSelector)}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Select furniture below
                  </button>
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {selectedFurniture.map((furniture) => (
                    <div
                      key={furniture.id}
                      className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="relative w-14 h-14 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                          src={furniture.imageUrl}
                          alt={furniture.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-800 font-medium truncate">
                          {furniture.name}
                        </p>
                        <p className="text-xs text-gray-500">{furniture.category}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveFurniture(furniture.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                        aria-label="Remove furniture"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || selectedFurniture.length === 0}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-300 disabled:to-gray-400 text-white px-6 py-4 rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </span>
              ) : (
                '✨ Generate Design'
              )}
            </button>
          </div>

          {/* Right Panel - Results & Furniture Library */}
          <div className="lg:col-span-2 space-y-6">
            {/* Design Results */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Design Results</h2>

              {!hasGenerated ? (
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-gray-500 font-medium mb-2">Select furniture and style, then click Generate</p>
                    <p className="text-gray-400 text-sm">AI will create a beautiful room design for you</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Generated Design Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((index) => (
                      <div key={index} className="relative group">
                        <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
                          <Image
                            src={`https://images.unsplash.com/photo-${1586023014704 + index}?w=600&h=400&fit=crop`}
                            alt={`Design ${index}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 50vw, 33vw"
                          />
                        </div>
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-lg flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity space-x-2">
                            <button className="px-4 py-2 bg-white text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                              View
                            </button>
                            <button className="px-4 py-2 bg-white text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Style Info */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">
                        {designStyles.find((s) => s.id === designStyle)?.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Design Style</p>
                        <p className="text-lg font-bold text-gray-900">
                          {designStyles.find((s) => s.id === designStyle)?.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        Download All
                      </button>
                      <button className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
                        Share
                      </button>
                    </div>
                  </div>

                  {/* Feature Under Development Notice */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <h3 className="font-semibold text-blue-900 mb-1">AI Feature in Development</h3>
                        <p className="text-sm text-blue-800">
                          The AI design generation is currently under development. The images shown are placeholders.
                          Stay tuned for the real AI-powered interior design coming soon!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Furniture Library */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Furniture Library</h2>
                <button
                  onClick={() => router.push('/')}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  Browse All →
                </button>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-4 max-h-96 overflow-y-auto">
                {furnitureList.slice(0, 12).map((furniture) => {
                  const isSelected = selectedFurniture.some((item) => item.id === furniture.id);
                  return (
                    <button
                      key={furniture.id}
                      onClick={() => handleToggleFurniture(furniture)}
                      className={`
                        relative group rounded-lg overflow-hidden border-2 transition-all
                        ${
                          isSelected
                            ? 'border-gray-900 ring-2 ring-gray-900'
                            : 'border-gray-200 hover:border-gray-400'
                        }
                      `}
                    >
                      <div className="relative aspect-square bg-gray-100">
                        <Image
                          src={furniture.imageUrl}
                          alt={furniture.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 33vw, 25vw"
                        />
                        {isSelected && (
                          <div className="absolute top-2 right-2 bg-gray-900 text-white rounded-full p-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="p-2 bg-white">
                        <p className="text-xs text-gray-700 truncate font-medium">
                          {furniture.name}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        )}

        {/* Pro Mode - AI Model with Detailed Parameters */}
        {mode === 'pro' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Panel - Detailed Parameters */}
            <div className="lg:col-span-1 space-y-6">
              {/* Room Type Selection */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  房間類型
                </h2>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value as RoomType)}
                  className="w-full rounded-lg border-2 border-gray-200 p-3 focus:outline-none focus:border-gray-900 transition-colors text-gray-900 font-medium bg-white"
                >
                  {ROOM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Style Selection */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  設計風格
                  <span className="ml-auto px-3 py-1 bg-gray-900 text-white rounded-full text-sm font-bold">
                    {selectedStyles.length}
                  </span>
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {STYLE_OPTIONS.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => handleStyleToggle(style.name)}
                      className={`
                        p-4 rounded-lg border-2 transition-all duration-200 text-center
                        ${
                          selectedStyles.includes(style.name)
                            ? 'border-gray-900 bg-gray-900 text-white shadow-lg'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
                        }
                      `}
                    >
                      <div className="text-3xl mb-2">{style.icon}</div>
                      <div className="text-sm font-medium">{style.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size and Budget */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">空間與預算</h2>
                <div className="space-y-6">
                  {/* Size */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      坪數
                    </label>
                    <input
                      type="number"
                      value={sizePing}
                      onChange={(e) => setSizePing(Number(e.target.value))}
                      min={1}
                      step={1}
                      className="w-full rounded-lg border-2 border-gray-200 p-3 focus:outline-none focus:border-gray-900 transition-colors"
                    />
                  </div>
                  {/* Budget */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      預算等級: {budget}
                    </label>
                    <input
                      type="range"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      min={0}
                      max={100}
                      step={1}
                      className="w-full accent-gray-900 h-2 rounded-lg"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>經濟</span>
                      <span>豪華</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Color Preferences */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">色彩偏好</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      主色調
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="h-12 w-16 rounded-lg border-2 border-gray-200 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        placeholder="#A0AEC0"
                        className="flex-1 rounded-lg border-2 border-gray-200 p-3 focus:outline-none focus:border-gray-900 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      禁用顏色 (逗號分隔)
                    </label>
                    <input
                      type="text"
                      value={bannedColors}
                      onChange={(e) => setBannedColors(e.target.value)}
                      placeholder="紅色, 紫色"
                      className="w-full rounded-lg border-2 border-gray-200 p-3 focus:outline-none focus:border-gray-900 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Special Requirements */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">特殊需求</h2>
                <div className="flex flex-wrap gap-3">
                  {SPECIAL_OPTIONS.map((special) => (
                    <button
                      key={special.id}
                      onClick={() => handleSpecialToggle(special.name)}
                      className={`
                        px-4 py-2 rounded-full border-2 transition-all duration-200 flex items-center gap-2
                        ${
                          specialReqs.includes(special.name)
                            ? 'border-gray-900 bg-gray-900 text-white'
                            : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                        }
                      `}
                    >
                      <span>{special.icon}</span>
                      <span className="text-sm font-medium">{special.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleAIModelGenerate}
                disabled={isGenerating || selectedStyles.length === 0}
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-300 disabled:to-gray-400 text-white px-6 py-4 rounded-xl text-lg font-bold transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    AI 生成中...
                  </span>
                ) : (
                  '✨ AI 生成設計'
                )}
              </button>
            </div>

            {/* Right Panel - Results */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">設計結果</h2>

                {error && (
                  <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-sm text-red-800">{error}</p>
                    </div>
                  </div>
                )}

                {!aiImageUrl && !isGenerating && (
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
                    <div className="text-center">
                      <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-gray-500 font-medium mb-2">設定參數後，點擊「AI 生成設計」</p>
                      <p className="text-gray-400 text-sm">AI 將為您創造專屬的室內設計方案</p>
                    </div>
                  </div>
                )}

                {isGenerating && (
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-gray-900 mb-4"></div>
                      <p className="text-gray-700 font-medium text-lg">AI 正在為您生成設計...</p>
                      <p className="text-gray-500 text-sm mt-2">請稍候片刻</p>
                    </div>
                  </div>
                )}

                {aiImageUrl && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                  >
                    {/* Generated Image */}
                    <div className="relative rounded-xl overflow-hidden border-2 border-gray-200">
                      <Image
                        src={aiImageUrl}
                        alt="AI 生成的室內設計圖"
                        width={1200}
                        height={800}
                        className="w-full h-auto"
                      />
                    </div>

                    {/* Design Info */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-gray-500 mb-1">房間類型</p>
                          <p className="text-lg font-bold text-gray-900">{roomType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">坪數</p>
                          <p className="text-lg font-bold text-gray-900">{sizePing} 坪</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">預算等級</p>
                          <p className="text-lg font-bold text-gray-900">{budget}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500 mb-1">風格</p>
                          <p className="text-lg font-bold text-gray-900">{selectedStyles.join(', ')}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg text-base font-medium hover:bg-gray-50 transition-colors">
                        下載設計圖
                      </button>
                      <button className="flex-1 px-6 py-3 bg-gray-900 text-white rounded-lg text-base font-medium hover:bg-gray-800 transition-colors">
                        分享設計
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function AIDesignerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <div className="flex items-center justify-center h-[calc(100vh-64px)]">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
              <div className="text-gray-600 text-lg font-light">Loading...</div>
            </div>
          </div>
        </div>
      }
    >
      <AIDesignerContent />
    </Suspense>
  );
}
