# 室內設計 AI 生成器 - 模組化架構

## 📁 模組結構

### 核心模組

#### 1. `imagen_client.py` - API 客戶端模組
**職責**: 與 Gemini Imagen 4.0 API 通信

**主要類**:
- `ImagenClient`: 封裝 Gemini API 調用邏輯

**主要方法**:
- `generate_image()`: 調用 API 生成圖片
  - 參數配置 (模型、數量、寬高比、安全過濾等)
  - 錯誤處理和日誌記錄
  - 返回 API 響應對象

**使用示例**:
```python
from imagen_client import ImagenClient

client = ImagenClient(api_key="your_api_key")
response = client.generate_image(
    prompt="A modern living room",
    model="imagen-4.0-generate-001",
    aspect_ratio="1:1"
)
```

---

#### 2. `image_processor.py` - 圖片處理模組
**職責**: 圖片格式轉換、尺寸調整和保存

**主要類**:
- `ImageProcessor`: 處理 API 返回的圖片對象

**主要方法**:
- `extract_pil_image()`: 從 Gemini API 對象提取 PIL Image
- `upscale_to_4k()`: 放大圖片至 4K 解析度 (3840x2160)
- `save_image()`: 保存為高品質 PNG (quality=98)
- `process_and_save()`: 完整流程 (提取 → 放大 → 保存)

**使用示例**:
```python
from image_processor import ImageProcessor

processor = ImageProcessor(output_dir="./generated_images")
filepath = processor.process_and_save(
    generated_image,
    upscale_4k=True
)
```

---

#### 3. `prompt_enhancer.py` - 提示詞增強模組
**職責**: 添加超高品質關鍵字和負面提示詞過濾

**主要類**:
- `PromptEnhancer`: 提示詞增強器 (靜態類)

**關鍵字庫**:
- `ULTRA_QUALITY_KEYWORDS`: 70+ 個品質關鍵字
  - 超高畫質 (4K/8K, photorealistic)
  - 頂級渲染 (ray tracing, PBR)
  - 專業光影 (cinematic lighting, volumetric)
  - 真實材質 (realistic materials, reflections)
  - 電影級鏡頭 (professional photography)
  - 完美構圖 (balanced composition)
  
- `ULTRA_NEGATIVE_KEYWORDS`: 70+ 個負面關鍵字
  - 過濾低品質 (low quality, blurry, pixelated)
  - 過濾風格問題 (cartoon, anime, sketch)
  - 過濾構圖問題 (bad composition, distorted)

**主要方法**:
- `enhance_prompt()`: 增強正面提示詞
- `enhance_negative_prompt()`: 增強負面提示詞
- `get_key_quality_keywords()`: 獲取精簡版關鍵字 (用於 API 長度限制)

**使用示例**:
```python
from prompt_enhancer import PromptEnhancer

enhanced = PromptEnhancer.enhance_prompt("A modern living room")
negative = PromptEnhancer.enhance_negative_prompt("low quality")
```

---

#### 4. `generate_interior.py` - 主生成器模組
**職責**: 整合所有模組，提供統一接口

**主要類**:
- `InteriorGenerator`: 室內設計圖片生成器

**主要方法**:
- `generate()`: 生成圖片的主要方法
  1. 增強提示詞 (PromptEnhancer)
  2. 調用 API (ImagenClient)
  3. 處理圖片 (ImageProcessor)
  4. 返回文件路徑

**工作流程**:
```
用戶提示詞
    ↓
提示詞增強 (70+ 關鍵字)
    ↓
API 調用 (Imagen 4.0)
    ↓
提取 PIL Image
    ↓
放大至 4K (3840x2160)
    ↓
保存高品質 PNG
    ↓
返回文件路徑
```

**使用示例**:
```python
from generate_interior import InteriorGenerator

generator = InteriorGenerator()
filepath = generator.generate(
    prompt="A modern minimalist living room",
    negative_prompt="low quality, blurry"
)
print(f"圖片已生成: {filepath}")
```

---

#### 5. `prompt_builder.py` - 提示詞構建器
**職責**: 從用戶參數構建固定格式提示詞

**主要函數**:
- `build_prompt_from_params()`: 構建提示詞

**支持參數**:
- `roomType`: 房間類型 (客廳、臥室、廚房等)
- `style`: 設計風格 (現代簡約、北歐、工業等)
- `area`: 坪數
- `budget`: 預算等級 (0-100)
- `colors`: 主色調列表
- `requirements`: 特殊需求

**映射表**:
- 中英文房間類型映射
- 中英文風格映射
- 預算等級描述

---

## 🔄 模組關係圖

```
┌─────────────────────────────────────────┐
│      generate_interior.py              │
│   (InteriorGenerator - 主協調器)        │
└──────────┬───────┬──────────┬───────────┘
           │       │          │
           ▼       ▼          ▼
    ┌──────────┐ ┌────────────┐ ┌─────────────┐
    │ imagen_  │ │   image_   │ │   prompt_   │
    │ client   │ │ processor  │ │  enhancer   │
    └──────────┘ └────────────┘ └─────────────┘
         │              │               │
         │              │               │
         ▼              ▼               ▼
    Gemini API    PIL Image      關鍵字庫
```

---

## 🎯 設計優勢

### 1. **職責分離** (Single Responsibility)
- 每個模組只負責一個明確的任務
- 易於理解和維護

### 2. **可重用性** (Reusability)
- 各模組可獨立使用
- 例如: `ImageProcessor` 可用於其他圖片處理任務

### 3. **可測試性** (Testability)
- 每個模組可獨立測試
- 易於編寫單元測試

### 4. **可擴展性** (Extensibility)
- 新增功能只需添加新模組
- 不影響現有代碼

### 5. **可維護性** (Maintainability)
- 修改某個功能只需改對應模組
- 減少代碼耦合

---

## 📝 使用示例

### 基礎使用
```python
from generate_interior import InteriorGenerator

# 初始化生成器
generator = InteriorGenerator()

# 生成圖片
filepath = generator.generate(
    prompt="A modern minimalist living room with large windows",
    negative_prompt="low quality, cluttered"
)

print(f"✅ 圖片已生成: {filepath}")
```

### 從參數構建
```python
from generate_interior import InteriorGenerator, build_prompt_from_params

# 構建提示詞
params = {
    "roomType": "客廳",
    "style": "現代簡約",
    "area": 20,
    "budget": 80,
    "colors": ["白色", "木色", "灰色"],
    "requirements": "需要大量收納空間"
}

prompt, negative_prompt = build_prompt_from_params(params)

# 生成圖片
generator = InteriorGenerator()
filepath = generator.generate(prompt, negative_prompt)
```

### 自定義 API 密鑰
```python
from generate_interior import InteriorGenerator

# 使用自定義 API 密鑰
generator = InteriorGenerator(api_key="your_custom_api_key")
filepath = generator.generate("A cozy bedroom")
```

---

## 🔧 配置說明

### 環境變量
```bash
# .env 文件
GEMINI_API_KEY=your_gemini_api_key_here
```

### 輸出目錄
- 默認: `backend/generated_images/`
- 可在 `generate_interior.py` 中修改 `OUTPUT_DIR`

### 圖片品質設置
- 格式: PNG
- 品質: 98 (0-100)
- 目標解析度: 4K (3840x2160)
- 縮放算法: LANCZOS (最高品質)

---

## 🚀 API 配置

### Gemini Imagen 4.0
- 模型: `imagen-4.0-generate-001`
- 寬高比: `1:1` (可選: 3:4, 4:3, 9:16, 16:9)
- 安全過濾: `block_low_and_above`
- 人物生成: `allow_adult`
- 圖片數量: 1-4 (默認 1)

---

## 📊 日誌系統

所有模組都使用統一的日誌格式:
- ✅ 成功操作
- 📐 尺寸/配置信息
- 🌐 API 調用
- 💾 文件保存
- ❌ 錯誤信息
- 🎯 品質關鍵字添加
- 🚫 負面關鍵字過濾

---

## 🔄 遷移指南

### 從舊版本升級
舊版本的代碼仍可正常工作:
```python
# 舊版本 API (仍然支持)
generator = InteriorGenerator()
filepath = generator.generate(prompt)
```

所有向後兼容性方法已保留:
- `_enhance_prompt_ultra()`: 調用新的 `PromptEnhancer`
- `_enhance_negative_prompt_ultra()`: 調用新的 `PromptEnhancer`

---

## 📦 依賴項

```
google-genai>=1.49.0
Pillow>=10.0.0
python-dotenv>=1.0.0
```

安裝:
```bash
pip install google-genai Pillow python-dotenv
```

---

## 🎨 生成品質

### 提示詞增強
- 70+ 個超高品質關鍵字
- 涵蓋: 畫質、渲染、光影、材質、鏡頭、構圖
- 自動添加，無需手動配置

### 負面過濾
- 70+ 個負面關鍵字
- 過濾: 低品質、構圖問題、風格問題、缺陷

### 圖片處理
- 原始: 1024x1024 (Imagen 4.0 輸出)
- 放大: 3840x2160 (4K)
- 算法: LANCZOS (最高品質縮放)
- 格式: PNG (無損)

---

## 📂 文件結構

```
backend/
├── generate_interior.py      # 主生成器 (協調所有模組)
├── imagen_client.py           # API 客戶端
├── image_processor.py         # 圖片處理器
├── prompt_enhancer.py         # 提示詞增強器
├── prompt_builder.py          # (已整合到 generate_interior.py)
├── api_server.py              # FastAPI 服務器
├── test_imagen.py             # 測試腳本
├── generated_images/          # 生成圖片輸出目錄
└── .env                       # 環境變量配置
```

---

## ✅ 完成

模組化重構已完成! 所有功能保持不變，代碼結構更清晰易維護。🎉
