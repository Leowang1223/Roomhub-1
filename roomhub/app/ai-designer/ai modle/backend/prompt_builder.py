from typing import List

def build_prompt(
    room_type: str,
    styles: List[str],
    size_ping: float,
    budget_scale: int,
    primary_color: str,
    special_requirements: List[str],
) -> tuple[str, str]:
    """
    回傳 (prompt, negative_prompt)
    """
    style_str = ", ".join(styles) if styles else "modern minimalism"
    special_str = ", ".join(special_requirements) if special_requirements else "functional"
    base_prompt = (
        f"Interior design render of a {room_type} in {style_str} style, "
        f"{size_ping} ping (~{size_ping*3.3:.0f} square meters), "
        f"budget level {budget_scale}/100, "
        f"primary color {primary_color}, "
        f"with {special_str}. High quality, detailed materials, photorealistic, "
        f"professional lighting, SDXL composition"
    )

    negative_prompt = (
        "low quality, blurry, lowres, artifacts, distorted, watermark, text, "
        "overexposed, underexposed, bad composition, ugly furniture"
    )

    return base_prompt, negative_prompt
from typing import List

def build_prompt(
    room_type: str,
    styles: List[str],
    size_ping: float,
    budget_scale: int,
    primary_color: str,
    special_requirements: List[str],
) -> tuple[str, str]:
    """
    回傳 (prompt, negative_prompt)
    """
    style_str = ", ".join(styles) if styles else "modern minimalism"
    special_str = ", ".join(special_requirements) if special_requirements else "functional"
    base_prompt = (
        f"Interior design render of a {room_type} in {style_str} style, "
        f"{size_ping} ping (~{size_ping*3.3:.0f} square meters), "
        f"budget level {budget_scale}/100, "
        f"primary color {primary_color}, "
        f"with {special_str}. High quality, detailed materials, photorealistic, "
        f"professional lighting, SDXL composition"
    )

    negative_prompt = (
        "low quality, blurry, lowres, artifacts, distorted, watermark, text, "
        "overexposed, underexposed, bad composition, ugly furniture"
    )

    return base_prompt, negative_prompt
