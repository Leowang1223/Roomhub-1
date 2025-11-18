# Google Imagen 3 API 設置指南

## ⚠️ 重要提醒

使用 Google Imagen 3 需要 **Google Cloud 帳號** 和 **啟用計費**。這是付費服務。

---

## 🔧 設置步驟

### 1. 創建 Google Cloud 項目

1. 前往 [Google Cloud Console](https://console.cloud.google.com/)
2. 點擊頂部的項目下拉選單
3. 點擊「新增項目」
4. 輸入項目名稱,記下項目 ID (例如: `my-interior-ai-12345`)

### 2. 啟用 Vertex AI API

1. 在 Google Cloud Console 中,前往「API 和服務」→「程式庫」
2. 搜尋「Vertex AI API」
3. 點擊「啟用」

### 3. 設置計費帳號

1. 前往「帳單」頁面
2. 關聯一個計費帳號到您的項目
3. ⚠️ 注意:圖片生成會產生費用

### 4. 創建 API 金鑰

#### 方法 A: 使用 API 金鑰 (簡單但權限較大)

1. 前往「API 和服務」→「憑證」
2. 點擊「建立憑證」→「API 金鑰」
3. 複製生成的 API 金鑰

#### 方法 B: 使用服務帳號 (推薦用於生產環境)

1. 前往「IAM 與管理」→「服務帳號」
2. 建立服務帳號
3. 授予「Vertex AI 使用者」角色
4. 建立 JSON 金鑰並下載

### 5. 更新 `.env` 檔案

編輯 `backend/.env`:

```env
# 使用 API 金鑰
GOOGLE_API_KEY=您的_API_金鑰

# 您的 Google Cloud 項目 ID
GOOGLE_CLOUD_PROJECT_ID=my-interior-ai-12345

# 區域 (預設: us-central1)
GOOGLE_CLOUD_LOCATION=us-central1
```

---

## 💰 費用參考 (2024/2025 價格)

- **Imagen 3**: 每張圖片約 $0.02-$0.08 USD
- **免費額度**: 新用戶通常有 $300 美元免費額度

詳情: [Vertex AI 定價](https://cloud.google.com/vertex-ai/pricing)

---

## 🧪 測試 API 連接

運行以下命令測試:

```bash
cd backend
python -c "from generate_interior import InteriorGenerator; g = InteriorGenerator(); print('✅ API 設置成功!')"
```

---

## ❌ 如果您尚未設置 Google Cloud

### 臨時解決方案:使用 Mock Server

我們已經提供了一個 Mock Server,可以生成測試圖片:

```bash
cd backend
python mock_server.py
```

然後在前端使用 `http://localhost:8000` 作為 API 端點。

---

## 🔄 其他替代方案

如果您不想使用 Google Cloud,可以考慮:

1. **Stable Diffusion (本地運行)**
   - 免費但需要 GPU
   - 首次下載約 6-7GB 模型

2. **OpenAI DALL-E**
   - 需要 OpenAI API 金鑰
   - 按使用量計費

3. **Replicate API**
   - 簡單易用
   - 多種模型可選

需要幫助設置其他方案嗎?
