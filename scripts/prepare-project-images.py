"""Prepare the generated originals as lightweight portfolio cover images."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SOURCES = Path.home() / ".codex/generated_images/01a22462-01e9-7000-aaf5-f4f6f3bdfc61"
IMAGES = {
    "exec-4feca7ee-5096-41cb-984f-fdf94b5a5cd0.png": "tower-detection.webp",
    "exec-74d06780-a366-4581-8ad9-3585c816d855.png": "pawsitive-studying.webp",
    "exec-21a8e155-a701-448b-b659-dec7d542adc2.png": "sea-level.webp",
}

if __name__ == "__main__":
    for source, name in IMAGES.items():
        image = Image.open(SOURCES / source).convert("RGB")
        image.thumbnail((960, 640), Image.Resampling.LANCZOS)
        target = ROOT / "public/projects" / name
        image.save(target, "WEBP", quality=84, method=6)
        print(f"{name}: {image.size}, {target.stat().st_size:,} bytes")
