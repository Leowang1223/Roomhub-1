import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI 室內設計生成器',
  description: '使用 AI 生成室內設計圖',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  )
}
