'use client'

// 圖片上傳元件 (拖拽上傳 + 檔案選擇)

import { useState, useRef, DragEvent } from 'react'
import Image from 'next/image'

interface ImageUploaderProps {
  onImageSelect: (file: File, preview: string) => void
  maxSize?: number // MB
  acceptedFormats?: string[]
}

export default function ImageUploader({
  onImageSelect,
  maxSize = 10,
  acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'],
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    // 檢查檔案格式
    if (!acceptedFormats.includes(file.type)) {
      setError(`不支援的檔案格式。請上傳 ${acceptedFormats.join(', ')}`)
      return false
    }

    // 檢查檔案大小
    const fileSizeMB = file.size / 1024 / 1024
    if (fileSizeMB > maxSize) {
      setError(`檔案太大。最大 ${maxSize}MB`)
      return false
    }

    setError(null)
    return true
  }

  const handleFile = (file: File) => {
    if (!validateFile(file)) return

    // 建立預覽
    const reader = new FileReader()
    reader.onloadend = () => {
      const previewUrl = reader.result as string
      setPreview(previewUrl)
      onImageSelect(file, previewUrl)
    }
    reader.readAsDataURL(file)
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file) {
      handleFile(file)
    }
  }

  const handleRemove = () => {
    setPreview(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="w-full">
      {!preview ? (
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`
            relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer
            transition-all duration-200
            ${isDragging
              ? 'border-orange-500 bg-orange-50'
              : 'border-gray-300 hover:border-gray-400 bg-gray-50'
            }
          `}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={acceptedFormats.join(',')}
            onChange={handleFileInput}
            className="hidden"
          />

          <div className="flex flex-col items-center justify-center space-y-4">
            {/* Upload Icon */}
            <div className={`
              w-16 h-16 rounded-full flex items-center justify-center
              ${isDragging ? 'bg-orange-100' : 'bg-gray-200'}
            `}>
              <svg
                className={`w-8 h-8 ${isDragging ? 'text-orange-500' : 'text-gray-400'}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>

            <div>
              <p className="text-lg font-medium text-gray-900 mb-1">
                {isDragging ? '放開以上傳' : '拖拽圖片到這裡'}
              </p>
              <p className="text-sm text-gray-500 mb-2">或</p>
              <p className="text-sm font-medium text-orange-600">
                點擊選擇檔案
              </p>
            </div>

            <p className="text-xs text-gray-400">
              支援 JPEG, PNG, WebP (最大 {maxSize}MB)
            </p>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border-2 border-gray-200">
          <Image
            src={preview}
            alt="上傳預覽"
            width={800}
            height={600}
            className="w-full h-auto object-cover"
          />

          {/* Remove Button */}
          <button
            onClick={handleRemove}
            className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Change Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-4 right-4 px-4 py-2 bg-white rounded-lg shadow-lg hover:bg-gray-100 transition-colors text-sm font-medium"
          >
            更換圖片
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept={acceptedFormats.join(',')}
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      )}

      {error && (
        <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
    </div>
  )
}
