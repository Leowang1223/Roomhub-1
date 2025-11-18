"""
測試 Gemini Imagen API 返回的圖片對象結構
"""
import os
from dotenv import load_dotenv
from google import genai
from google.genai import types
from PIL import Image

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=api_key)

print("🧪 測試 Imagen API...")

response = client.models.generate_images(
    model='imagen-4.0-generate-001',
    prompt='A modern living room with minimalist design',
    config=types.GenerateImagesConfig(
        number_of_images=1,
        aspect_ratio="1:1",
        safety_filter_level="block_low_and_above",
        person_generation="allow_adult"
    )
)

print(f"✅ API 調用成功")
print(f"📊 返回結果類型: {type(response)}")
print(f"📊 generated_images 數量: {len(response.generated_images)}")

generated_image = response.generated_images[0]
print(f"📊 generated_image 類型: {type(generated_image)}")
print(f"📊 generated_image.image 類型: {type(generated_image.image)}")

# 檢查可用屬性
print(f"📊 generated_image.image 屬性:")
for attr in dir(generated_image.image):
    if not attr.startswith('_'):
        print(f"  - {attr}")

# 測試不同的獲取方式
try:
    # 方式 1: 直接使用
    print(f"\n🔍 測試方式 1: 直接使用 image")
    img = generated_image.image
    print(f"  類型: {type(img)}")
    if hasattr(img, 'size'):
        print(f"  尺寸: {img.size}")
    else:
        print(f"  ❌ 沒有 size 屬性")
except Exception as e:
    print(f"  ❌ 錯誤: {e}")

try:
    # 方式 2: 使用 _pil_image
    print(f"\n🔍 測試方式 2: 使用 _pil_image")
    if hasattr(generated_image.image, '_pil_image'):
        img = generated_image.image._pil_image
        print(f"  類型: {type(img)}")
        print(f"  尺寸: {img.size}")
        print(f"  ✅ 成功!")
    else:
        print(f"  ❌ 沒有 _pil_image 屬性")
except Exception as e:
    print(f"  ❌ 錯誤: {e}")

try:
    # 方式 3: 使用 show() 方法
    print(f"\n🔍 測試方式 3: 檢查 show() 方法")
    if hasattr(generated_image.image, 'show'):
        print(f"  ✅ 有 show() 方法")
        # generated_image.image.show()  # 這會打開圖片
    else:
        print(f"  ❌ 沒有 show() 方法")
except Exception as e:
    print(f"  ❌ 錯誤: {e}")

print("\n✅ 測試完成")
