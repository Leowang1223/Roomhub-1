'use client';

import Image from 'next/image';
import { Furniture } from '@/types/furniture';

interface FurnitureCardProps {
  furniture: Furniture;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}

export default function FurnitureCard({ furniture, isSelected, onToggleSelect }: FurnitureCardProps) {
  return (
    <div
      className={`
        group relative bg-white rounded-sm border transition-all duration-300 cursor-pointer
        hover:shadow-lg
        ${isSelected ? 'border-gray-800 shadow-md ring-2 ring-gray-800' : 'border-gray-200'}
      `}
      onClick={() => onToggleSelect(furniture.id)}
    >
      {/* 選擇指示器 */}
      <div className="absolute top-3 right-3 z-10">
        <div
          className={`
            w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
            ${isSelected ? 'bg-gray-800 border-gray-800' : 'bg-white border-gray-300 group-hover:border-gray-500'}
          `}
        >
          {isSelected && (
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          )}
        </div>
      </div>

      {/* 家具圖片 */}
      <div className="relative w-full aspect-square bg-gray-50 overflow-hidden">
        <Image
          src={furniture.imageUrl}
          alt={furniture.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* 家具名稱 */}
      <div className="p-4">
        <h3 className="text-sm font-light text-gray-800 text-center truncate">
          {furniture.name}
        </h3>
      </div>

      {/* 選擇按鈕提示 */}
      <div className="absolute inset-0 bg-gray-900 bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300 pointer-events-none" />
    </div>
  );
}
