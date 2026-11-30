import os
import io
import json
import pymupdf
from PIL import Image

SKIN_IDS = [
    "neoclassical",
    "baroque",
    "aurora",
    "ethereal",
    "filigree",
    "acanthus",
    "anthropomorphic",
    "pixel-art",
    "conceptual-sketch",
    "luxury-typography",
    "japandi",
    "memphis",
    "bohemian",
    "shabby-chic",
    "cottagecore",
    "victorian",
    "art-deco",
    "art-nouveau",
    "mystical-western",
    "kitsch",
    "y2k",
    "bauhaus",
    "brutalism",
    "cybercore",
    "synthwave",
    "vaporwave",
    "pop-art",
    "bento-box",
    "graffiti",
    "tenebrism",
    "gothic",
    "pointillism",
    "mixed-media",
    "steampunk",
    "kawaii",
    "coquette",
    "surrealism",
    "utilitarian",
    "mid-century",
    "scrapbook",
    "neo-frutiger-aero",
    "dark-magic-academia",
    "light-academia",
    "wabi-sabi",
    "south-west",
    "nautical",
    "rebus",
    "glassmorphism",
    "modular-typography",
    "neo-brutalism"
]

doc = pymupdf.open("public/design styles.pdf")

# Collect large showcase images in order
showcase_xrefs = []
for page_num in range(3, 42):
    page = doc[page_num]
    for img in page.get_images():
        xref = img[0]
        data = doc.extract_image(xref)
        if data["width"] > 3000:
            showcase_xrefs.append(xref)

print(f"Discovered {len(showcase_xrefs)} showcase strips in PDF")
assert len(showcase_xrefs) == len(SKIN_IDS), f"Mismatch: {len(showcase_xrefs)} vs {len(SKIN_IDS)}"

manifest = {}

for idx, (skin_id, xref) in enumerate(zip(SKIN_IDS, showcase_xrefs)):
    out_dir = os.path.join("public", "skins", skin_id)
    os.makedirs(out_dir, exist_ok=True)
    
    img_data = doc.extract_image(xref)
    full_img = Image.open(io.BytesIO(img_data["image"]))
    
    # Save optimized strip
    strip_w = 1600
    strip_h = int(full_img.height * (strip_w / full_img.width))
    resized_strip = full_img.resize((strip_w, strip_h), Image.Resampling.LANCZOS)
    strip_path = os.path.join(out_dir, "strip.webp")
    resized_strip.save(strip_path, "WEBP", quality=82)
    
    # 4 individual poster crops
    col_w = full_img.width / 4.0
    poster_paths = []
    
    for c in range(4):
        # Slightly inset horizontally by 1.5% to remove potential outer borders
        left = int(c * col_w + col_w * 0.015)
        right = int((c + 1) * col_w - col_w * 0.015)
        top = int(full_img.height * 0.015)
        bottom = int(full_img.height * 0.985)
        
        crop = full_img.crop((left, top, right, bottom))
        # Resize to crisp web display height ~720px
        target_h = 720
        target_w = int(crop.width * (target_h / crop.height))
        crop_resized = crop.resize((target_w, target_h), Image.Resampling.LANCZOS)
        
        poster_file = f"poster-{c+1}.webp"
        poster_full_path = os.path.join(out_dir, poster_file)
        crop_resized.save(poster_full_path, "WEBP", quality=84)
        poster_paths.append(f"/skins/{skin_id}/{poster_file}")
    
    # Hero poster is poster 1 (or 2/3 depending on composition, default 1)
    hero_path = f"/skins/{skin_id}/poster-1.webp"
    
    manifest[skin_id] = {
        "strip": f"/skins/{skin_id}/strip.webp",
        "hero": hero_path,
        "posters": poster_paths
    }
    print(f"[{idx+1}/50] Processed {skin_id} -> strip + 4 posters")

manifest_path = os.path.join("content", "skins-assets.json")
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2)

print(f"\nSuccessfully generated all assets and saved manifest to {manifest_path}!")
