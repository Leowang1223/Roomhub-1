"""
提示詞增強模組
負責添加超高品質關鍵字和負面提示詞過濾
"""
import logging
from typing import Optional

logger = logging.getLogger(__name__)


class PromptEnhancer:
    """提示詞增強器 - 添加 4K 電影級品質關鍵字"""
    
    # 超高品質關鍵字庫 (70+ 個)
    ULTRA_QUALITY_KEYWORDS = [
        # === 超高畫質 (4K+) ===
        "ultra high resolution",
        "4K resolution",
        "8K quality",
        "extreme detail",
        "hyper realistic",
        "photorealistic render",
        "professional photography",
        "crystal clear",
        "razor sharp focus",
        "pixel perfect",
        
        # === 頂級渲染 ===
        "ray tracing",
        "global illumination",
        "physically based rendering",
        "PBR materials",
        "unreal engine quality",
        "octane render",
        "corona renderer",
        "V-Ray quality",
        
        # === 專業光影 ===
        "cinematic lighting",
        "studio lighting",
        "natural sunlight",
        "volumetric lighting",
        "soft ambient lighting",
        "rim lighting",
        "three-point lighting",
        "god rays",
        "light rays through windows",
        "soft shadows",
        "contact shadows",
        "ambient occlusion",
        
        # === 真實材質 ===
        "realistic materials",
        "physically accurate textures",
        "high-quality PBR materials",
        "micro surface details",
        "realistic wood grain",
        "polished surfaces",
        "fabric texture detail",
        "realistic reflections",
        "subsurface scattering",
        "metallic reflections",
        "glass refraction",
        
        # === 電影級鏡頭 ===
        "professional interior photography",
        "architectural photography",
        "wide-angle lens",
        "35mm lens",
        "full-frame camera",
        "shallow depth of field",
        "bokeh background",
        "cinematic framing",
        
        # === 完美構圖 ===
        "balanced composition",
        "rule of thirds",
        "leading lines",
        "symmetrical design",
        "harmonious colors",
        "perfect perspective",
        "spatial depth",
        "foreground interest",
        "detailed background",
        
        # === 氛圍營造 ===
        "cozy atmosphere",
        "warm inviting ambiance",
        "elegant mood",
        "sophisticated interior",
        "luxurious feel",
        
        # === 技術細節 ===
        "anti-aliasing",
        "anisotropic filtering",
        "color grading",
        "professional color correction",
        "HDR lighting",
        "wide dynamic range"
    ]
    
    # 負面關鍵字庫 (70+ 個)
    ULTRA_NEGATIVE_KEYWORDS = [
        # === 畫質問題 ===
        "low quality",
        "low resolution",
        "blurry",
        "out of focus",
        "soft focus",
        "pixelated",
        "grainy",
        "noisy",
        "compression artifacts",
        "jpeg artifacts",
        "aliasing",
        "jagged edges",
        "banding",
        
        # === 光影問題 ===
        "bad lighting",
        "flat lighting",
        "harsh shadows",
        "no shadows",
        "overexposed",
        "underexposed",
        "too dark",
        "too bright",
        "unnatural lighting",
        
        # === 材質問題 ===
        "unrealistic materials",
        "plastic looking",
        "fake textures",
        "low quality textures",
        "repetitive patterns",
        "tiling artifacts",
        
        # === 構圖問題 ===
        "bad composition",
        "unbalanced",
        "cropped",
        "cut off",
        "awkward framing",
        "bad perspective",
        "distorted",
        "warped",
        "fisheye distortion",
        
        # === 內容問題 ===
        "messy",
        "cluttered",
        "chaotic",
        "disorganized",
        "ugly",
        "poorly designed",
        "amateur",
        "unprofessional",
        
        # === 風格問題 ===
        "cartoon",
        "anime",
        "illustration",
        "painting",
        "drawing",
        "sketch",
        "3D render look",
        "CGI look",
        "video game graphics",
        "low poly",
        
        # === 缺陷 ===
        "deformed",
        "disfigured",
        "mutated",
        "duplicate",
        "morbid",
        "mutilated",
        
        # === 不需要的元素 ===
        "watermark",
        "text",
        "signature",
        "username",
        "logo",
        "copyright",
        "date stamp",
        
        # === 其他 ===
        "boring",
        "plain",
        "simple",
        "minimalist defects"
    ]
    
    @classmethod
    def enhance_prompt(cls, prompt: str) -> str:
        """
        增強提示詞 - 添加超高品質關鍵字
        
        Args:
            prompt: 原始提示詞
            
        Returns:
            增強後的提示詞
        """
        enhanced = f"{prompt}, {', '.join(cls.ULTRA_QUALITY_KEYWORDS)}"
        logger.info(f"🎯 已添加 {len(cls.ULTRA_QUALITY_KEYWORDS)} 個超高品質關鍵字")
        return enhanced
    
    @classmethod
    def enhance_negative_prompt(cls, negative_prompt: Optional[str] = None) -> str:
        """
        增強負面提示詞 - 過濾所有低品質元素
        
        Args:
            negative_prompt: 原始負面提示詞
            
        Returns:
            增強後的負面提示詞
        """
        if negative_prompt:
            enhanced = f"{negative_prompt}, {', '.join(cls.ULTRA_NEGATIVE_KEYWORDS)}"
        else:
            enhanced = ", ".join(cls.ULTRA_NEGATIVE_KEYWORDS)
        
        logger.info(f"🚫 已添加 {len(cls.ULTRA_NEGATIVE_KEYWORDS)} 個負面過濾關鍵字")
        return enhanced
    
    @classmethod
    def get_key_quality_keywords(cls) -> str:
        """
        獲取最重要的品質關鍵字 (用於 API 提示詞長度限制)
        
        Returns:
            精簡的品質關鍵字字符串
        """
        return "ultra high resolution, 4K, photorealistic, professional interior photography, cinematic lighting, realistic materials"
