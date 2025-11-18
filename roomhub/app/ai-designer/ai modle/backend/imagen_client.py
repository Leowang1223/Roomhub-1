"""
Gemini Imagen API 客戶端模組
負責與 Gemini API 通信
"""
import os
import logging
from typing import Optional
from dotenv import load_dotenv
from google import genai
from google.genai import types

logger = logging.getLogger(__name__)


class ImagenClient:
    """Gemini Imagen API 客戶端"""
    
    def __init__(self, api_key: Optional[str] = None):
        """
        初始化 Gemini Imagen 客戶端
        
        Args:
            api_key: Gemini API 密鑰 (如果未提供，從環境變量讀取)
        """
        if api_key is None:
            load_dotenv()
            api_key = os.getenv("GEMINI_API_KEY")
        
        if not api_key:
            raise ValueError("GEMINI_API_KEY 未設定，請於 .env 檔中配置或直接傳入")
        
        self.api_key = api_key
        self.client = genai.Client(api_key=api_key)
        
        logger.info("✅ Gemini Imagen 4.0 API 已初始化")
    
    def generate_image(
        self,
        prompt: str,
        model: str = "imagen-4.0-generate-001",
        number_of_images: int = 1,
        aspect_ratio: str = "1:1",
        safety_filter_level: str = "block_low_and_above",
        person_generation: str = "allow_adult"
    ):
        """
        調用 Gemini Imagen API 生成圖片
        
        Args:
            prompt: 提示詞
            model: 模型名稱
            number_of_images: 生成圖片數量 (1-4)
            aspect_ratio: 寬高比 ("1:1", "3:4", "4:3", "9:16", "16:9")
            safety_filter_level: 安全過濾等級
            person_generation: 人物生成設置
            
        Returns:
            API 響應對象
            
        Raises:
            Exception: API 調用失敗
        """
        logger.info(f"🌐 調用 Gemini Imagen API...")
        logger.info(f"📝 模型: {model}")
        logger.info(f"📝 提示詞長度: {len(prompt)} 字元")
        
        try:
            response = self.client.models.generate_images(
                model=model,
                prompt=prompt,
                config=types.GenerateImagesConfig(
                    number_of_images=number_of_images,
                    aspect_ratio=aspect_ratio,
                    safety_filter_level=safety_filter_level,
                    person_generation=person_generation
                )
            )
            
            logger.info(f"✅ API 調用成功")
            logger.info(f"📊 生成圖片數量: {len(response.generated_images)}")
            
            return response
            
        except Exception as e:
            error_msg = f"Gemini API 調用失敗: {str(e)}"
            logger.error(f"❌ {error_msg}")
            raise Exception(error_msg)
