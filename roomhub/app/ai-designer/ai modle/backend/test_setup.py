"""
測試 Imagen API 設置
運行此腳本以驗證 API 配置是否正確
"""

import os
from dotenv import load_dotenv

def test_env_variables():
    """檢查環境變數"""
    load_dotenv()
    
    print("🔍 檢查環境變數...")
    print("-" * 50)
    
    api_key = os.getenv("GOOGLE_API_KEY") or os.getenv("GEMINI_API_KEY")
    project_id = os.getenv("GOOGLE_CLOUD_PROJECT_ID")
    location = os.getenv("GOOGLE_CLOUD_LOCATION", "us-central1")
    
    if not api_key:
        print("❌ GOOGLE_API_KEY 或 GEMINI_API_KEY 未設定")
        print("   請在 .env 檔案中設置 GOOGLE_API_KEY")
        return False
    else:
        print(f"✅ API Key: {api_key[:10]}...{api_key[-4:]}")
    
    if not project_id:
        print("❌ GOOGLE_CLOUD_PROJECT_ID 未設定")
        print("   請在 .env 檔案中設置您的 Google Cloud 項目 ID")
        return False
    else:
        print(f"✅ Project ID: {project_id}")
    
    print(f"✅ Location: {location}")
    print("-" * 50)
    return True

def test_import():
    """測試模組導入"""
    print("\n📦 測試模組導入...")
    print("-" * 50)
    
    try:
        from generate_interior import InteriorGenerator
        print("✅ generate_interior 模組導入成功")
        return True
    except Exception as e:
        print(f"❌ 導入失敗: {e}")
        return False

def test_initialization():
    """測試初始化"""
    print("\n🔧 測試 InteriorGenerator 初始化...")
    print("-" * 50)
    
    try:
        from generate_interior import InteriorGenerator
        generator = InteriorGenerator()
        print("✅ InteriorGenerator 初始化成功")
        print(f"   Endpoint: {generator.endpoint[:50]}...")
        return True
    except Exception as e:
        print(f"❌ 初始化失敗: {e}")
        print("\n💡 提示:")
        print("   1. 確認已在 Google Cloud Console 創建項目")
        print("   2. 確認已啟用 Vertex AI API")
        print("   3. 確認 API 金鑰有效")
        print("   4. 查看 IMAGEN_SETUP.md 獲取詳細設置說明")
        return False

def main():
    print("=" * 50)
    print("🧪 Imagen API 設置測試")
    print("=" * 50)
    
    # 測試環境變數
    if not test_env_variables():
        print("\n❌ 環境變數設置不完整")
        print("\n📝 請參考 IMAGEN_SETUP.md 完成設置")
        print("   或使用 Mock Server 進行測試: python mock_server.py")
        return
    
    # 測試導入
    if not test_import():
        print("\n❌ 模組導入失敗")
        print("\n💡 請確認已安裝所有依賴: pip install -r requirements.txt")
        return
    
    # 測試初始化
    if not test_initialization():
        return
    
    print("\n" + "=" * 50)
    print("✅ 所有測試通過!")
    print("=" * 50)
    print("\n🚀 您現在可以:")
    print("   1. 啟動 API 服務器: python api_server.py")
    print("   2. 或使用 Mock Server: python mock_server.py")
    print("\n⚠️  注意: 實際生成圖片需要有效的 Google Cloud 計費帳號")

if __name__ == "__main__":
    main()
