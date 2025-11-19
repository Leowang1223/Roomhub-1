# RoomHub - 智能家具瀏覽與設計平台

<div align="center">

**一個現代化的家具展示與 AI 室內設計搭配平台**

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)](https://tailwindcss.com/)

</div>

---

## 📋 目錄

- [專案簡介](#專案簡介)
- [核心功能](#核心功能)
- [技術架構](#技術架構)
- [頁面說明](#頁面說明)
- [組件系統](#組件系統)
- [資料管理](#資料管理)
- [快速開始](#快速開始)
- [專案結構](#專案結構)

---

## 🎯 專案簡介

RoomHub 是一個現代化的家具電商平台，結合了優雅的購物體驗和創新的 AI 室內設計功能。平台提供直觀的家具瀏覽、收藏管理，以及 AI 驅動的智能室內設計搭配服務。

### 主要特色

- 🛋️ **豐富的家具目錄** - 涵蓋多種家具分類的完整產品展示
- ❤️ **智能收藏系統** - 本地持久化的收藏功能，支援快速存取
- 🤖 **AI 室內設計** - 智能家具搭配與空間設計建議
- 🎨 **優雅的使用者介面** - 現代化設計風格與流暢的互動體驗
- 📱 **響應式設計** - 完美適配桌面、平板和行動裝置

---

## ✨ 核心功能

### 1. 家具瀏覽系統

#### 主頁展示
- **New Deals** - 最新商品展示區（前 8 件商品）
- **Great Value Deals** - 超值特惠區（50-75% 折扣商品）
- **動態分類篩選** - 8 種家具分類即時切換
- **產品卡片** - 包含圖片、價格、評分、折扣標籤

#### 商品詳情
- **雙欄式佈局** - 左側資訊（40%）+ 右側圖庫（60%）
- **完整產品資訊** - 名稱、分類、評分、價格、描述、特點
- **圖片輪播** - 多角度產品展示
- **折扣計算** - 自動顯示折扣價與節省金額
- **快速操作** - 收藏、購物車、查看官網

### 2. 收藏管理系統

#### 收藏功能
- **一鍵收藏** - 在任何產品卡片或詳情頁快速收藏
- **本地儲存** - 使用 localStorage 實現持久化儲存
- **數量統計** - 導航欄即時顯示收藏數量
- **狀態同步** - 全站收藏狀態實時更新

#### 收藏頁面
- **收藏列表** - 格狀展示所有收藏商品
- **詳細資訊** - 每個商品顯示完整資訊
- **快速操作** - 移除收藏、查看詳情、訪問官網
- **空狀態提示** - 友善的空列表引導

### 3. AI 智能設計

#### 設計風格選擇
- **6 種設計風格**
  - 🏢 現代簡約（Modern）
  - 🌲 北歐風（Nordic）
  - ⚙️ 工業風（Industrial）
  - 🎋 日式（Japanese）
  - 🏮 新中式（Chinese）
  - 🏡 美式鄉村（American）

#### 家具選擇器
- **智能家具選擇** - 從完整目錄中挑選家具
- **視覺化呈現** - 即時預覽選中的家具組合
- **靈活調整** - 隨時添加或移除家具
- **URL 參數傳遞** - 支援從商品頁直接帶入選品

#### AI 設計生成
- **一鍵生成** - 根據選擇的風格和家具生成設計
- **模擬 AI 處理** - 包含載入動畫和進度提示
- **視覺化結果** - 展示設計效果圖
- **設計說明** - 提供詳細的設計理念和搭配建議

### 4. 分類導航系統

- **8 大家具分類**
  - Table（桌子）
  - Dressers（梳妝台/櫃子）
  - Sofa（沙發）
  - Chair（椅子）
  - Bed（床）
  - Lamps（燈具）
  - Speakers（音響）
  - Others（其他）

- **互動特效**
  - 橫向滾動支援
  - 選中狀態高亮
  - 平滑切換動畫

---

## 🛠️ 技術架構

### 前端框架
- **Next.js 16.0.1** - React 框架，支援 App Router
- **React 19.2.0** - 最新的 React 版本
- **TypeScript 5.x** - 型別安全的開發體驗

### 樣式系統
- **Tailwind CSS 4.0** - 原子化 CSS 框架
- **PostCSS** - CSS 後處理器
- **響應式設計** - 移動優先的設計方案

### 開發工具
- **ESLint** - 程式碼品質檢查
- **Next.js Image** - 圖片自動優化
- **TypeScript Strict Mode** - 嚴格的型別檢查

### 狀態管理
- **React Context API** - 全局狀態管理（收藏功能）
- **React Hooks** - 現代化的狀態邏輯
- **localStorage** - 本地資料持久化

---

## 📄 頁面說明

### 主頁 (`/`)
- **路徑**: `app/page.tsx`
- **功能**: 
  - 展示所有家具產品
  - 分類篩選
  - New Deals 和 Great Value Deals 專區
  - 響應式網格佈局
- **特點**: 
  - 載入狀態動畫
  - 產品卡片懸停效果
  - 分類即時切換

### 商品詳情頁 (`/product/[id]`)
- **路徑**: `app/product/[id]/page.tsx`
- **功能**:
  - 動態路由參數獲取商品 ID
  - 完整商品資訊展示
  - 多圖片輪播
  - 收藏與購物車操作
- **特點**:
  - 麵包屑導航
  - 價格與折扣計算
  - 產品特點清單
  - 官網連結

### 收藏頁 (`/favorites`)
- **路徑**: `app/favorites/page.tsx`
- **功能**:
  - 展示所有收藏商品
  - 收藏數量統計
  - 快速移除收藏
  - 跳轉到商品詳情
- **特點**:
  - 空狀態友善提示
  - 商品資訊完整展示
  - 一鍵移除功能

### AI 設計頁 (`/ai-designer`)
- **路徑**: `app/ai-designer/page.tsx`
- **功能**:
  - 設計風格選擇
  - 家具選擇器
  - AI 設計生成
  - 設計結果展示
- **特點**:
  - 三欄式佈局
  - URL 參數解析
  - 模擬 AI 處理
  - 互動式家具選擇

---

## 🧩 組件系統

### Navbar（導航欄）
- **檔案**: `components/Navbar.tsx`
- **功能**:
  - 品牌 Logo
  - 搜尋框（桌面版）
  - AI 設計快速入口
  - 收藏數量徽章
  - 使用者頭像
- **特性**: 固定在頂部，半透明背景，響應式隱藏

### CategoryNav（分類導航）
- **檔案**: `components/CategoryNav.tsx`
- **功能**:
  - 顯示所有產品分類
  - 處理分類選擇事件
  - 高亮當前選中分類
- **特性**: 橫向滾動，平滑過渡動畫

### ProductCard（產品卡片）
- **檔案**: `components/ProductCard.tsx`
- **功能**:
  - 產品縮圖展示
  - 價格與折扣顯示
  - 評分星級
  - 快速收藏按鈕
- **特性**: 懸停放大效果，折扣標籤，收藏狀態同步

### FurnitureCard（家具卡片）
- **檔案**: `components/FurnitureCard.tsx`
- **功能**:
  - AI 設計器中使用
  - 家具選擇/取消選擇
  - 視覺化選中狀態
- **特性**: 選中邊框高亮，勾選圖標

---

## 💾 資料管理

### FavoritesContext（收藏上下文）
- **檔案**: `contexts/FavoritesContext.tsx`
- **提供功能**:
  ```typescript
  - favorites: FavoriteItem[]          // 收藏列表
  - addToFavorites(furniture)          // 添加收藏
  - removeFromFavorites(id)            // 移除收藏
  - isFavorite(id): boolean            // 檢查收藏狀態
  - favoritesCount: number             // 收藏數量
  ```
- **資料持久化**:
  - 使用 localStorage 儲存
  - 自動序列化/反序列化
  - 日期格式處理

### Furniture 型別定義
- **檔案**: `types/furniture.ts`
- **資料結構**:
  ```typescript
  interface Furniture {
    id: string
    name: string
    category: string
    price: number
    currency?: string
    discount?: number
    rating: number
    imageUrl: string
    images?: string[]
    description: string
    features?: string[]
    officialUrl: string
    source?: {
      id: string
      name: string
    }
    insights?: {
      dimensions?: {
        width?: number
        depth?: number
        height?: number
        unit: 'cm' | 'mm' | 'in'
      }
      materials: string[]
      styles: string[]
      spaces: string[]
      risk?: {
        flags: string[]
      }
    }
    recommendations?: {
      id: string
      name: string
      price: number
      currency?: string
    }[]
  }
  ```

### 產品資料
- **檔案**: `public/furniture.json`
- **內容**: 包含所有家具產品的完整資訊
- **存取**: 透過 fetch API 動態載入

---
### 後台爬蟲 / 資料增強層
- **檔案**: `data/crawler/sources/*.json` 與 `lib/crawler/*`
- **重點功能**:
  - connector 支援 IKEA / Shopee / Amazon 以及 RoomHub 靜態 JSON，易於擴充
  - `lib/crawler/tagging.ts` 自動標記尺寸、材質、風格、空間
  - `lib/crawler/risk.ts` 推論易碎 / 高退貨率 / 超大物流風險
  - `lib/crawler/recommendations.ts` 產出價格、材質、風格皆相容的推薦
- **API**:
  - `GET /api/products`：輸出整份 enriched catalog（`?refresh=true` 立即重新爬蟲）
  - `GET /api/products/[id]`：單品詳情（含 insights / recommendations）
- **輸出欄位**:
  - `insights.dimensions | materials | styles | spaces | risk.flags`
  - `recommendations` 內含便宜/材質/風格等推薦理由

---
### 後台爬蟲 / 資料增強層
- **檔案**: `data/crawler/sources/*.json` 與 `lib/crawler/*`
- **重點功能**:
  - connector 支援 IKEA / Shopee / Amazon 以及 RoomHub 靜態 JSON，易於擴充
  - `lib/crawler/tagging.ts` 自動標記尺寸、材質、風格、空間
  - `lib/crawler/risk.ts` 推論易碎 / 高退貨率 / 超大物流風險
  - `lib/crawler/recommendations.ts` 產出價格、材質、風格皆相容的推薦
- **API**:
  - `GET /api/products`：輸出整份 enriched catalog（`?refresh=true` 立即重新爬蟲）
  - `GET /api/products/[id]`：單品詳情（含 insights / recommendations）
- **輸出欄位**:
  - `insights.dimensions | materials | styles | spaces | risk.flags`
  - `recommendations` 內含便宜/材質/風格等推薦理由

---

## 🚀 快速開始

### 環境需求
- Node.js 20.x 或更高版本
- npm 或 yarn 套件管理器

### 安裝步驟

1. **安裝相依套件**
   ```bash
 npm install
  ```

2. **啟動開發伺服器**
  ```bash
  npm run dev
  ```
   - Next.js 前台預設埠：`http://localhost:3000`
   - 後台監控服務會同步啟動在 `http://localhost:4000`，可檢視資料來源狀態並手動觸發重新爬蟲 (`POST /refresh`)

3. **開啟瀏覽器**
   ```
   http://localhost:3000
   ```

### 可用指令

```bash
npm run dev      # 啟動開發伺服器
npm run build    # 建置生產版本
npm run start    # 啟動生產伺服器
npm run lint     # 執行程式碼檢查
```

---

## 📁 專案結構

```
roomhub/
├── app/                          # Next.js App Router 頁面
│   ├── layout.tsx               # 根佈局組件
│   ├── page.tsx                 # 主頁
│   ├── globals.css              # 全域樣式
│   ├── ai-designer/             # AI 設計頁面
│   │   └── page.tsx
│   ├── favorites/               # 收藏頁面
│   │   └── page.tsx
│   └── product/                 # 商品詳情頁
│       └── [id]/
│           └── page.tsx
├── components/                   # 可重用組件
│   ├── Navbar.tsx               # 導航欄
│   ├── CategoryNav.tsx          # 分類導航
│   ├── ProductCard.tsx          # 產品卡片
│   └── FurnitureCard.tsx        # 家具卡片
├── contexts/                     # React Context
│   └── FavoritesContext.tsx     # 收藏狀態管理
├── types/                        # TypeScript 型別定義
│   └── furniture.ts             # 家具資料型別
├── public/                       # 靜態資源
│   └── furniture.json           # 產品資料
├── package.json                  # 專案設定與依賴
├── tsconfig.json                 # TypeScript 設定
├── tailwind.config.ts            # Tailwind CSS 設定
├── next.config.ts                # Next.js 設定
├── postcss.config.mjs            # PostCSS 設定
└── eslint.config.mjs             # ESLint 設定
```

---

## 🎨 設計特點

### 視覺設計
- **配色方案**: 現代灰階 + 橘紅漸層點綴
- **字型系統**: 系統原生字型堆疊，優化閱讀體驗
- **間距系統**: 遵循 Tailwind CSS 間距規範
- **陰影效果**: 多層次陰影營造深度感

### 互動設計
- **懸停效果**: 產品卡片放大、陰影加深
- **過渡動畫**: 所有狀態變化平滑過渡
- **載入狀態**: 友善的載入動畫與提示
- **空狀態**: 具引導性的空列表設計

### 響應式設計
- **斷點設計**:
  - `sm`: 640px（平板）
  - `md`: 768px（中型平板）
  - `lg`: 1024px（筆電）
  - `xl`: 1280px（桌面）
- **自適應佈局**: 格線系統自動調整列數
- **移動優先**: 從小螢幕開始設計

---

## 🔄 使用者流程

### 瀏覽與購物流程
1. **首頁瀏覽** → 查看 New Deals 或 Great Value Deals
2. **分類篩選** → 透過分類導航縮小選擇範圍
3. **產品詳情** → 點擊產品卡片查看完整資訊
4. **收藏管理** → 將喜歡的商品加入收藏
5. **官網購買** → 透過官方連結完成購買

### AI 設計流程
1. **進入 AI 設計器** → 從導航欄或首頁入口進入
2. **選擇設計風格** → 從 6 種風格中選擇偏好
3. **挑選家具** → 從目錄中選擇心儀的家具
4. **生成設計** → 點擊生成按鈕，AI 處理配置
5. **查看結果** → 瀏覽設計效果圖與搭配建議

---

## ⚡ 性能優化

### 圖片優化
- 使用 Next.js Image 組件自動優化
- 響應式圖片尺寸
- 延遲載入（Lazy Loading）
- WebP 格式支援

### 程式碼優化
- Client-side 渲染優化
- 組件延遲載入
- 資料快取機制
- 最小化重新渲染

### 資料管理
- localStorage 快取
- 條件式資料載入
- 狀態更新批次處理

---

## 🔮 未來規劃

### 功能擴充
- [ ] 真實的 AI 設計 API 整合
- [ ] 使用者帳號系統
- [ ] 購物車完整功能
- [ ] 訂單管理系統
- [ ] 商品評論與評分
- [ ] 多語言支援

### 技術升級
- [ ] 後端 API 開發
- [ ] 資料庫整合
- [ ] 支付系統串接
- [ ] 圖片上傳與管理
- [ ] SEO 優化
- [ ] PWA 支援

### 使用者體驗
- [ ] 進階搜尋功能
- [ ] 商品比較功能
- [ ] AR 家具預覽
- [ ] 社群分享功能
- [ ] 個人化推薦

---

## 📝 開發注意事項

### 資料結構
- 所有產品資料儲存在 `public/furniture.json`
- 修改產品資料後需重新啟動開發伺服器
- 圖片 URL 需為有效的網路資源或本地路徑

### 狀態管理
- 收藏功能依賴 `FavoritesContext`
- 須在 `layout.tsx` 中包裹 `FavoritesProvider`
- localStorage 資料會在初次載入時讀取

### 樣式開發
- 使用 Tailwind CSS 工具類別
- 自訂樣式放在 `globals.css`
- 遵循響應式設計原則

---

## 📄 授權

本專案為學習與展示用途。

---

## 🤝 貢獻

歡迎提交 Issue 或 Pull Request 來改進此專案！

---

<div align="center">

**使用 ❤️ 和 Next.js 打造**

[查看線上 Demo](#) | [回報問題](#) | [功能建議](#)

</div>
- **功能**:
  - 設計風格選擇
  - 家具選擇器
  - AI 設計生成
  - 設計結果展示
- **特點**:
  - 三欄式佈局
  - URL 參數解析
  - 模擬 AI 處理
  - 互動式家具選擇

---

## 🧩 組件系統

### Navbar（導航欄）
- **檔案**: `components/Navbar.tsx`
- **功能**:
  - 品牌 Logo
  - 搜尋框（桌面版）
  - AI 設計快速入口
  - 收藏數量徽章
  - 使用者頭像
- **特性**: 固定在頂部，半透明背景，響應式隱藏

### CategoryNav（分類導航）
- **檔案**: `components/CategoryNav.tsx`
- **功能**:
  - 顯示所有產品分類
  - 處理分類選擇事件
  - 高亮當前選中分類
- **特性**: 橫向滾動，平滑過渡動畫

### ProductCard（產品卡片）
- **檔案**: `components/ProductCard.tsx`
- **功能**:
  - 產品縮圖展示
  - 價格與折扣顯示
  - 評分星級
  - 快速收藏按鈕
- **特性**: 懸停放大效果，折扣標籤，收藏狀態同步

### FurnitureCard（家具卡片）
- **檔案**: `components/FurnitureCard.tsx`
- **功能**:
  - AI 設計器中使用
  - 家具選擇/取消選擇
  - 視覺化選中狀態
- **特性**: 選中邊框高亮，勾選圖標

---

## 💾 資料管理

### FavoritesContext（收藏上下文）
- **檔案**: `contexts/FavoritesContext.tsx`
- **提供功能**:
  ```typescript
  - favorites: FavoriteItem[]          // 收藏列表
  - addToFavorites(furniture)          // 添加收藏
  - removeFromFavorites(id)            // 移除收藏
  - isFavorite(id): boolean            // 檢查收藏狀態
  - favoritesCount: number             // 收藏數量
  ```
- **資料持久化**:
  - 使用 localStorage 儲存
  - 自動序列化/反序列化
  - 日期格式處理

### Furniture 型別定義
- **檔案**: `types/furniture.ts`
- **資料結構**:
  ```typescript
  interface Furniture {
    id: string
    name: string
    category: string
    price: number
    currency?: string
    discount?: number
    rating: number
    imageUrl: string
    images?: string[]
    description: string
    features?: string[]
    officialUrl: string
    source?: {
      id: string
      name: string
    }
    insights?: {
      dimensions?: {
        width?: number
        depth?: number
        height?: number
        unit: 'cm' | 'mm' | 'in'
      }
      materials: string[]
      styles: string[]
      spaces: string[]
      risk?: {
        flags: string[]
      }
    }
    recommendations?: {
      id: string
      name: string
      price: number
    }[]
  }
  ```

### 產品資料
- **檔案**: `public/furniture.json`
- **內容**: 包含所有家具產品的完整資訊
- **存取**: 透過 fetch API 動態載入

---

## 🚀 快速開始

### 環境需求
- Node.js 20.x 或更高版本
- npm 或 yarn 套件管理器

### 安裝步驟

1. **安裝相依套件**
   ```bash
   npm install
   ```

2. **啟動開發伺服器**
   ```bash
   npm run dev
   ```

3. **開啟瀏覽器**
   ```
   http://localhost:3000
   ```

### 可用指令

```bash
npm run dev      # 啟動開發伺服器
npm run build    # 建置生產版本
npm run start    # 啟動生產伺服器
npm run lint     # 執行程式碼檢查
```

---

## 📁 專案結構
  - 大尺寸產品圖片
  - 圖片輪播功能（如有多張圖片）
  - 縮圖選擇器

### 3. AI 搭配功能頁面
- **風格選擇區**:
  - 6 種設計風格：現代簡約、北歐風、工業風、日式、新中式、美式鄉村
  - 圖標按鈕選擇

- **家具選擇區**:
  - 顯示已選家具列表
  - 家具庫網格展示
  - 點擊選擇/取消選擇

- **生成設計**:
  - "生成設計方案"按鈕
  - 模擬 AI 生成過程
  - 4 張設計結果圖展示（使用佔位圖片）
  - 下載和分享功能

## 設計風格

- **背景**: 淺灰色漸層 (from-gray-50 via-gray-100 to-gray-200)
- **卡片**: 白色背景，圓角設計，柔和陰影
- **字體**: Inter 無襯線字體
- **色彩主題**:
  - 主色：灰色系 (gray-900, gray-800)
  - 強調色：橘紅色漸層 (orange-500 to red-500)
  - 折扣標籤：紅色 (red-600)

## 模擬數據

項目包含 24 件家具的模擬數據，每件商品包含：
- ID、名稱、分類
- 價格、評分
- 圖片 URL（使用 Unsplash 真實圖片）
- 描述、特點
- 官方網址
- 是否獨家、折扣信息

## 安裝和運行

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run dev
```
訪問 [http://localhost:3000](http://localhost:3000) 查看應用

### 構建生產版本
```bash
npm run build
npm start
```

## 項目結構

```
roomhub/
├── app/
│   ├── page.tsx              # 主頁
│   ├── layout.tsx            # 根佈局
│   ├── globals.css           # 全局樣式
│   ├── product/[id]/
│   │   └── page.tsx          # 商品詳情頁
│   └── ai-designer/
│       └── page.tsx          # AI 設計頁面
├── components/
│   ├── Navbar.tsx            # 導航欄組件
│   ├── CategoryNav.tsx       # 分類導航組件
│   ├── ProductCard.tsx       # 產品卡片組件
│   └── FurnitureCard.tsx     # 家具卡片組件（用於 AI 頁面）
├── types/
│   └── furniture.ts          # TypeScript 類型定義
├── public/
│   └── furniture.json        # 家具數據
└── README.md
```

## 路由說明

- `/` - 主頁（家具瀏覽）
- `/product/[id]` - 商品詳情頁
- `/ai-designer` - AI 設計室
- `/ai-designer?selected=1,2,3` - 帶有預選家具的 AI 設計室

## 響應式設計

- **桌面端**: 完整功能展示
- **平板端**: 調整網格佈局
- **移動端**: 單列佈局，隱藏部分元素

## 動畫效果

- 平滑的頁面切換
- 產品卡片懸停效果（縮放、陰影）
- 載入動畫（旋轉圖標）
- 平滑滾動
- 過渡動畫 (transition-all duration-300)

## 注意事項

- 所有功能僅為前端展示，無後端實現
- AI 搭配功能為 UI 展示，點擊生成顯示佔位圖片
- 使用假數據和真實的 Unsplash 圖片
- 購物車、收藏等功能為演示界面，無實際功能

## 未來改進方向

1. 整合真實的 AI 設計生成 API
2. 添加用戶認證系統
3. 實現購物車和收藏功能
4. 添加搜尋功能
5. 整合支付系統
6. 添加用戶評論系統
7. 實現真實的圖片上傳功能

## 授權

本專案僅供學習和演示使用。

---

© 2024 RoomHub. All rights reserved.
"# Roomhub-N"  
