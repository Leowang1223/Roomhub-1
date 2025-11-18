"""
Mock server for testing frontend without SDXL model
只用於測試前端功能，不實際生成圖片
"""
import os
import time
from typing import List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from PIL import Image, ImageDraw, ImageFont

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "generated_images")

app = FastAPI(title="AI Interior Design API (Mock)", version="0.1.0")

# CORS for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure output directory exists
os.makedirs(OUTPUT_DIR, exist_ok=True)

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

def generate_mock_image(req: GenerateRequest) -> str:
    """生成一張帶有文字說明的測試圖片"""
    # 創建一張圖片
    width, height = 1024, 1024
    img = Image.new('RGB', (width, height), color='#f5f5f5')
    draw = ImageDraw.Draw(img)
    
    # 添加文字說明
    text_lines = [
        f"房間類型: {req.room_type}",
        f"風格: {', '.join(req.styles)}",
        f"坪數: {req.size_ping}",
        f"預算: {req.budget_scale}/100",
        f"主色: {req.primary_color}",
        f"特殊需求: {', '.join(req.special_requirements)}",
        "",
        "這是 Mock 測試圖片",
        "實際部署時會使用 SDXL 模型生成真實圖片"
    ]
    
    y_offset = 100
    for line in text_lines:
        draw.text((50, y_offset), line, fill='#333333')
        y_offset += 80
    
    # 保存圖片
    fname = f"interior_mock_{int(time.time())}.png"
    fpath = os.path.join(OUTPUT_DIR, fname)
    img.save(fpath)
    
    return fname

@app.get("/")
def root():
    return {"message": "AI Interior Design API (Mock Mode) - Frontend Testing"}

@app.post("/generate-interior", response_model=GenerateResponse)
def generate_interior(req: GenerateRequest):
    """生成室內設計圖（Mock 模式）"""
    file_name = generate_mock_image(req)
    image_url = f"http://localhost:8000/generated_images/{file_name}"
    return GenerateResponse(image_url=image_url)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
