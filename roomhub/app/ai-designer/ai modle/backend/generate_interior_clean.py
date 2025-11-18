import os
import uuid
import logging
from typing import Optional
from dotenv import load_dotenv
from PIL import Image
import google.generativeai as genai

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "generated_images")

class InteriorGenerator:
    def __init__(self):
        """初始化 Gemini Imagen 3.0 API"""
        os.makedirs(OUTPUT_DIR, exist_ok=True)
        
        load_dotenv()
        self.api_key = os.getenv("GEMINI_API_KEY")
        
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY 未設定,請於 .env 檔中配置")
        
        # 配置 Gemini API
        genai.configure(api_key=self.api_key)
        
        # 使用 Imagen 3.0 Generate 模型 (圖片生成專用)
        self.model = genai.GenerativeModel('imagen-3.0-generate-001')
        
        logger.info("✅ Gemini Imagen 3.0 API 已初始化 (imagen-3.0-generate-001)")

    def generate(
        self,
        prompt: str,
        negative_prompt: Optional[str] = None,
        seed: Optional[int] = None,
        steps: int = 40,
        guidance_scale: float = 8.5,
        width: int = 1024,
        height: int = 1024,
    ) -> str:
        """
        使用 Gemini Imagen 3.0 生成高品質室內設計圖片
        
        Args:
            prompt: 描述提示詞
            negative_prompt: 負面提示詞
            seed: 隨機種子
            width: 圖片寬度
            height: 圖片高度
            steps: 迭代步數
            guidance_scale: CFG Scale
        
        Returns:
            圖片檔案路徑
        """
        logger.info("🎨 開始使用 Gemini Imagen 3.0 生成高品質室內設計圖片...")
        logger.info(f"📐 解析度: {width}x{height}, 步數: {steps}, CFG: {guidance_scale}")
        logger.info(f"📝 提示詞: {prompt[:150]}...")
        
        # 增強提示詞 - 添加高品質關鍵字
        enhanced_prompt = self._enhance_prompt(prompt)
        
        # 增強負面提示詞
        enhanced_negative = self._enhance_negative_prompt(negative_prompt)
        
        # 構建完整提示詞
        full_prompt = enhanced_prompt
        if enhanced_negative:
            full_prompt += f"\n\nNegative prompt: {enhanced_negative}"
        
        logger.info("🌐 調用 Gemini Imagen 3.0 API...")
        
        try:
            # 調用 Gemini Imagen API
            response = self.model.generate_images(
                prompt=full_prompt,
                number_of_images=1,
                aspect_ratio="1:1",
                safety_filter_level="block_some",
                person_generation="allow_adult"
            )
            
            # 獲取生成的圖片
            if response.images and len(response.images) > 0:
                image_data = response.images[0]._pil_image
                
                # 保存圖片
                fname = f"{uuid.uuid4().hex}.png"
                fpath = os.path.join(OUTPUT_DIR, fname)
                image_data.save(fpath, quality=95, optimize=True)
                
                logger.info(f"✅ 高品質 AI 圖片已生成: {fname}")
                logger.info(f"📊 實際尺寸: {image_data.size}")
                
                return fpath
            else:
                raise Exception("Gemini API 未返回圖片")
                
        except Exception as e:
            logger.error(f"❌ Gemini Imagen 3.0 生成失敗: {e}")
            raise Exception(f"圖片生成失敗: {str(e)}")
    
    def _enhance_prompt(self, prompt: str) -> str:
        """
        增強提示詞 - 添加高品質渲染關鍵字
        
        包含:
        - 畫質提升: ultra detailed, 8k render, photorealistic, high resolution, sharp focus
        - 光影效果: cinematic lighting, volumetric light, soft shadows, natural light rays
        - 材質真實: realistic materials, physically accurate textures, high quality surfaces
        - 鏡頭構圖: wide-angle lens, professional interior photography, balanced composition, depth of field
        """
        quality_keywords = [
            # 畫質
            "ultra detailed",
            "8k render",
            "photorealistic",
            "high resolution",
            "sharp focus",
            
            # 光影
            "cinematic lighting",
            "volumetric light",
            "soft shadows",
            "natural light rays",
            
            # 材質
            "realistic materials",
            "physically accurate textures",
            "high quality surfaces",
            
            # 鏡頭
            "wide-angle lens",
            "professional interior photography",
            "architectural photography",
            
            # 構圖
            "balanced composition",
            "depth of field",
            "highly detailed background",
            "perfect perspective"
        ]
        
        # 將品質關鍵字添加到提示詞末尾
        enhanced = f"{prompt}, {', '.join(quality_keywords)}"
        
        logger.info(f"🎯 提示詞已增強 (添加 {len(quality_keywords)} 個品質關鍵字)")
        
        return enhanced
    
    def _enhance_negative_prompt(self, negative_prompt: Optional[str]) -> str:
        """
        增強負面提示詞 - 避免低品質輸出
        """
        base_negative = negative_prompt or ""
        
        quality_negative = [
            # 畫質問題
            "blurry", "low quality", "low resolution", "pixelated", "grainy", "noisy", "jpeg artifacts",
            
            # 構圖問題
            "distorted", "deformed", "bad perspective", "cropped", "out of frame",
            
            # 內容問題
            "messy", "cluttered", "chaotic", "ugly", "poorly designed",
            
            # 風格問題
            "unrealistic", "cartoon", "anime", "3d render", "cgi", "painting", "drawing",
            
            # 其他
            "watermark", "text", "signature", "username", "dark", "underexposed", "overexposed"
        ]
        
        if base_negative:
            enhanced = f"{base_negative}, {', '.join(quality_negative)}"
        else:
            enhanced = ", ".join(quality_negative)
        
        return enhanced


def build_prompt_from_params(params: dict) -> tuple:
    """
    使用固定模板構建提示詞
    
    模板格式:
    A {area} square meter {room_type} designed in {style_list} interior design style.
    Main color palette: {main_color}.
    Avoid using these colors: {avoid_colors}.
    Budget level: {budget_level} out of 100.
    Special requirements: {special_requirements}.
    The design should focus on: {focus_summary}.
    Lighting: bright natural daylight with soft shadows.
    Rendered as a professional interior visualization.
    
    Returns:
        (prompt, negative_prompt)
    """
    # 提取參數
    room_type = params.get("roomType", params.get("room_type", "living room"))
    style = params.get("style", params.get("styles", ["modern"]))[0] if isinstance(params.get("style", params.get("styles", ["modern"])), list) else params.get("style", "modern")
    area = params.get("area", params.get("size_ping", 15))
    budget = params.get("budget", params.get("budget_scale", 50))
    colors = params.get("colors", params.get("primary_color", []))
    requirements = params.get("requirements", params.get("special_requirements", ""))
    
    # 房間類型映射
    room_map = {
        "客廳": "living room",
        "臥室": "bedroom",
        "廚房": "kitchen",
        "浴室": "bathroom",
        "書房": "study room",
        "餐廳": "dining room"
    }
    
    # 風格映射
    style_map = {
        "現代風格": "modern minimalist",
        "現代簡約": "modern minimalist",
        "北歐風格": "scandinavian",
        "工業風格": "industrial loft",
        "日式風格": "japanese zen",
        "美式風格": "american classic",
        "中式風格": "chinese traditional"
    }
    
    room_english = room_map.get(room_type, room_type)
    style_english = style_map.get(style, style)
    
    # 處理顏色
    if isinstance(colors, list):
        main_colors = ", ".join(colors) if colors else "neutral tones"
    else:
        main_colors = colors or "neutral tones"
    
    avoid_colors = "overly bright neon colors, clashing patterns"
    
    # 預算等級描述
    if budget > 80:
        budget_desc = "luxury high-end furnishings with premium materials"
    elif budget > 50:
        budget_desc = "mid-range quality furniture with good materials"
    else:
        budget_desc = "affordable practical furniture with efficient space usage"
    
    # 焦點摘要
    focus_summary = budget_desc
    if requirements:
        focus_summary += f", {requirements}"
    
    # 構建完整提示詞 (使用固定模板)
    prompt = f"""A {area} square meter {room_english} designed in {style_english} interior design style.
Main color palette: {main_colors}.
Avoid using these colors: {avoid_colors}.
Budget level: {budget} out of 100.
Special requirements: {requirements or 'None'}.
The design should focus on: {focus_summary}.
Lighting: bright natural daylight with soft shadows.
Rendered as a professional interior visualization"""
    
    # 負面提示詞 (將在 _enhance_negative_prompt 中進一步增強)
    negative_prompt = "blurry, low quality, distorted, messy, cluttered"
    
    logger.info(f"📝 使用固定模板生成提示詞")
    logger.info(f"提示詞:\n{prompt}")
    
    return prompt, negative_prompt
