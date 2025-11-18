# AI 室內設計生成器 - 啟動指南

## 📁 專案結構
```
ai modle/
├── backend/
│   ├── api_server.py          # 完整版 API（需要 SDXL 模型）
│   ├── mock_server.py         # Mock 版 API（測試用，不需模型）
│   ├── prompt_builder.py      # Prompt 組裝模組
│   ├── generate_interior.py   # SDXL 圖片生成模組
│   ├── requirements.txt       # Python 依賴
│   └── generated_images/      # 生成的圖片存放處
└── frontend/
    ├── app/
    │   ├── layout.tsx
    │   ├── globals.css
    │   └── design-test/
    │       └── page.tsx       # 主測試頁面
    ├── components/ui/         # UI 組件
    ├── package.json
    └── ...配置檔案
```

## ✅ 目前狀態

### 前端（已啟動）
- ✅ Next.js 開發伺服器已運行在 **http://localhost:3000**
- ✅ 可以訪問設計測試頁面：**http://localhost:3000/design-test**
- ✅ 所有 UI 組件已完成（Input, Slider, MultiSelect, Button）
- ✅ 表單包含所有需求欄位：
  - 房間類型（下拉選單）
  - 風格（多選 chip）
  - 坪數（number）
  - 預算（slider）
  - 主色/禁用顏色
  - 特殊需求（checkbox）

### 後端（需要 Python）
- ⚠️ 您的系統需要安裝 Python 3.10+ 才能運行後端
- ✅ 已準備完整版 `api_server.py`（使用 SDXL 模型）
- ✅ 已準備測試版 `mock_server.py`（不需模型，生成測試圖片）

## 🚀 如何啟動後端

### 選項 1：安裝 Python 並運行完整版（推薦）

1. **安裝 Python 3.10+**
   - 前往 https://www.python.org/downloads/
   - 下載並安裝（記得勾選 "Add Python to PATH"）

2. **安裝依賴**
   ```powershell
   cd backend
   pip install -r requirements.txt
   ```

3. **啟動 API 服務器**
   ```powershell
   uvicorn api_server:app --reload
   ```
   - 服務將運行在 http://localhost:8000
   - 首次使用會下載 SDXL 模型（約 6-7GB）

### 選項 2：運行 Mock 版本（快速測試）

如果您想先測試前端功能而不等待模型下載：

```powershell
cd backend
pip install fastapi uvicorn pillow pydantic
python mock_server.py
```

Mock 版本會生成帶有參數說明的測試圖片。

## 🧪 測試步驟

1. **訪問測試頁面**
   - 在瀏覽器打開：http://localhost:3000/design-test

2. **填寫表單**
   - 選擇房間類型：客廳
   - 選擇風格：現代簡約、北歐
   - 輸入坪數：20
   - 調整預算：60
   - 主色：#A0AEC0
   - 禁用顏色：紅色, 紫色
   - 特殊需求：收納多、影音娛樂

3. **點擊「生成設計圖」**
   - 前端會 POST 到後端 API
   - 後端生成圖片並返回 URL
   - 前端顯示生成的圖片（帶動畫效果）

## 📋 範例 API 請求

```bash
curl -X POST http://localhost:8000/generate-interior \
  -H "Content-Type: application/json" \
  -d '{
    "room_type": "客廳",
    "styles": ["現代簡約", "北歐"],
    "size_ping": 22,
    "budget_scale": 60,
    "primary_color": "#A0AEC0",
    "banned_colors": "紅色, 紫色",
    "special_requirements": ["收納多", "影音娛樂"],
    "seed": 1234
  }'
```

## 🔧 VS Code 啟動方式

### 方法 1：使用終端分頁
1. 開啟第一個終端：
   ```powershell
   cd frontend
   npm run dev
   ```

2. 開啟第二個終端（新分頁）：
   ```powershell
   cd backend
   uvicorn api_server:app --reload
   # 或測試版：python mock_server.py
   ```

### 方法 2：使用背景執行
```powershell
# 前端（前台）
cd frontend; npm run dev

# 後端（新終端）
cd backend; uvicorn api_server:app --reload
```

## 📦 依賴資訊

### 前端依賴（已安裝）
- Next.js 14.2.6
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios

### 後端依賴（需安裝）
- FastAPI
- uvicorn
- diffusers（SDXL）
- transformers
- torch
- Pillow

## 🎯 功能驗證清單

- ✅ 前端頁面正常顯示
- ✅ 表單輸入正常
- ✅ 多選風格 chip 互動正常
- ✅ Slider 滑動正常
- ⏳ 提交表單到後端（等待後端啟動）
- ⏳ 接收並顯示生成圖片（等待後端啟動）
- ⏳ Framer Motion 動畫效果（等待後端啟動）

## 📝 注意事項

1. **模組化設計**：所有代碼都採用模組化架構，方便移植到主專案
2. **Prompt 組裝**：`prompt_builder.py` 獨立處理提示詞生成
3. **圖片生成**：`generate_interior.py` 封裝 SDXL 生成邏輯
4. **API 層**：`api_server.py` 處理 HTTP 請求與回應
5. **靜態檔案**：生成的圖片自動通過 FastAPI 靜態檔案服務提供

## 🐛 問題排查

### 前端問題
- 如果 port 3000 被佔用：修改 `package.json` 的 dev script 為 `next dev -p 3001`

### 後端問題
- Python 未安裝：請按上述步驟安裝
- Port 8000 被佔用：修改 `api_server.py` 中的 port 參數
- CUDA 不可用：代碼會自動降級到 CPU（較慢）

## 🎉 下一步

1. 安裝 Python 並啟動後端
2. 測試完整的生成流程
3. 根據需求調整 prompt 模板
4. 整合到主專案中
