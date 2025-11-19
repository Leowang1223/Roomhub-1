'use client'

// 登入/登出按鈕元件

import { useSession, signIn, signOut } from 'next-auth/react'
import Image from 'next/image'

export default function AuthButton() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
    )
  }

  if (session) {
    return (
      <div className="relative group">
        <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          {session.user?.image ? (
            <Image
              src={session.user.image}
              alt={session.user.name || '用戶'}
              width={32}
              height={32}
              className="rounded-full"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-sm font-medium">
              {session.user?.name?.[0] || session.user?.email?.[0] || 'U'}
            </div>
          )}
        </button>

        {/* 下拉選單 */}
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
          <div className="p-3 border-b border-gray-100">
            <p className="font-medium text-gray-900 truncate">
              {session.user?.name || '用戶'}
            </p>
            <p className="text-sm text-gray-500 truncate">
              {session.user?.email}
            </p>
          </div>

          <div className="py-1">
            <a
              href="/orders"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              我的訂單
            </a>
            <a
              href="/ai-designer"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              我的設計
            </a>
            <a
              href="/favorites"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              我的最愛
            </a>
          </div>

          <div className="py-1 border-t border-gray-100">
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
            >
              登出
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={() => signIn()}
      className="px-4 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
    >
      登入
    </button>
  )
}
