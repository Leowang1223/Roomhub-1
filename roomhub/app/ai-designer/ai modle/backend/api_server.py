import os
from typing import List, Optional
import logging

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from prompt_builder import build_prompt
from generate_interior import InteriorGenerator, OUTPUT_DIR, build_prompt_from_params

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AI Interior Design API", version="0.1.0")

# CORS for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve generated images
app.mount("/generated_images", StaticFiles(directory=OUTPUT_DIR), name="generated_images")

class GenerateRequest(BaseModel):
    room_type: str = Field(..., description="客廳/臥室/餐廳/工作區/廚房")
    styles: List[str] = Field(default_factory=list)
    size_ping: float = Field(..., gt=0)
    budget_scale: int = Field(..., ge=0, le=100)
    primary_color: str
    banned_colors: Optional[str] = None
    special_requirements: List[str] = Field(default_factory=list)
    seed: Optional[int] = None

class GenerateResponse(BaseModel):
    image_url: str
    prompt: Optional[str] = None

# 初始化生成器
try:
    generator = InteriorGenerator()
    logger.info("✅ AI 模型載入成功")
except Exception as e:
    logger.error(f"❌ AI 模型載入失敗: {e}")
    generator = None

@app.post("/generate-interior", response_model=GenerateResponse)
def generate_interior(req: GenerateRequest):
    """生成室內設計圖片"""
    if generator is None:
        raise HTTPException(status_code=503, detail="AI 模型未載入")
    
    try:
        logger.info(f"📥 收到生成請求: {req.room_type} - {req.styles}")
        
        prompt, negative_prompt = build_prompt(
            room_type=req.room_type,
            styles=req.styles,
            size_ping=req.size_ping,
            budget_scale=req.budget_scale,
            primary_color=req.primary_color,
            special_requirements=req.special_requirements,
        )

        # 可將禁用顏色加入 negative_prompt
        if req.banned_colors:
            negative_prompt = (negative_prompt or "") + f", {req.banned_colors}"
        
        logger.info(f"📝 生成提示詞: {prompt[:100]}...")

        path = generator.generate(
            prompt=prompt,
            negative_prompt=negative_prompt,
            seed=req.seed,
            steps=25,  # 減少步數加快生成
            guidance_scale=7.5,
            width=512,
            height=512,
        )
        
        file_name = os.path.basename(path)
        image_url = f"http://localhost:8000/generated_images/{file_name}"
        
        logger.info(f"✅ 圖片已生成: {image_url}")
        return GenerateResponse(image_url=image_url, prompt=prompt)
        
    except Exception as e:
        logger.error(f"❌ 生成失敗: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    """健康檢查"""
    return {
        "status": "healthy",
        "model_loaded": generator is not None
    }

if __name__ == "__main__":
    import uvicorn
    logger.info("🚀 啟動 API 服務器...")
    uvicorn.run(app, host="0.0.0.0", port=8000)

