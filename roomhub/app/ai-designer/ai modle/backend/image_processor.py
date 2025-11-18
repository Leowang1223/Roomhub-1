"""
圖片處理模組
負責圖片格式轉換、尺寸調整和保存
"""
import os
import uuid
import logging
from PIL import Image
from typing import Tuple

logger = logging.getLogger(__name__)


class ImageProcessor:
    """圖片處理器 - 處理圖片轉換、縮放和保存"""
    
    def __init__(self, output_dir: str):
        """
        初始化圖片處理器
        
        Args:
            output_dir: 輸出目錄路徑
        """
        self.output_dir = output_dir
        os.makedirs(output_dir, exist_ok=True)
    
    def extract_pil_image(self, generated_image) -> Image.Image:
        """
        從 Gemini API 返回的對象中提取 PIL Image
        
        Args:
            generated_image: Gemini API 返回的 GeneratedImage 對象
            
        Returns:
            PIL Image 對象
            
        Raises:
            Exception: 如果無法提取有效的圖片
        """
        # 從 GeneratedImage 對象提取 PIL Image
        if hasattr(generated_image.image, '_pil_image'):
            image_data = generated_image.image._pil_image
        else:
            # 備用方案: 直接使用 image 對象
            image_data = generated_image.image
        
        # 驗證是否為 PIL Image 對象
        if not isinstance(image_data, Image.Image):
            error_msg = f"無效的圖片類型: {type(image_data)}"
            logger.error(f"❌ {error_msg}")
            raise Exception(error_msg)
        
        logger.info(f"✅ 成功提取 PIL Image")
        return image_data
    
    def upscale_to_4k(self, image: Image.Image, target_size: Tuple[int, int] = (3840, 2160)) -> Image.Image:
        """
        將圖片放大至 4K 解析度
        
        Args:
            image: 原始 PIL Image
            target_size: 目標尺寸 (寬, 高)
            
        Returns:
            放大後的 PIL Image
        """
        current_size = image.size
        logger.info(f"📐 原始尺寸: {current_size}")
        
        # 檢查是否需要放大
        if current_size[0] < target_size[0] or current_size[1] < target_size[1]:
            logger.info(f"📐 放大至 4K ({target_size[0]}x{target_size[1]})...")
            image = image.resize(target_size, Image.Resampling.LANCZOS)
            logger.info(f"✅ 放大完成")
        else:
            logger.info(f"✅ 已達到目標尺寸，無需放大")
        
        return image
    
    def save_image(self, image: Image.Image, prefix: str = "", quality: int = 98) -> str:
        """
        保存圖片為高品質 PNG
        
        Args:
            image: PIL Image 對象
            prefix: 文件名前綴
            quality: 圖片品質 (0-100)
            
        Returns:
            保存的文件完整路徑
        """
        # 生成唯一文件名
        filename = f"{prefix}{uuid.uuid4().hex}_4k.png" if prefix else f"{uuid.uuid4().hex}_4k.png"
        filepath = os.path.join(self.output_dir, filename)
        
        # 保存圖片
        image.save(filepath, quality=quality, optimize=True)
        
        logger.info(f"💾 圖片已保存: {filename}")
        logger.info(f"📊 最終尺寸: {image.size}")
        logger.info(f"📂 文件路徑: {filepath}")
        
        return filepath
    
    def process_and_save(self, generated_image, upscale_4k: bool = True) -> str:
        """
        完整處理流程: 提取 -> 放大 -> 保存
        
        Args:
            generated_image: Gemini API 返回的 GeneratedImage 對象
            upscale_4k: 是否放大到 4K
            
        Returns:
            保存的文件完整路徑
        """
        # 提取 PIL Image
        image = self.extract_pil_image(generated_image)
        
        # 放大到 4K (如果需要)
        if upscale_4k:
            image = self.upscale_to_4k(image)
        
        # 保存圖片
        filepath = self.save_image(image)
        
        return filepath
