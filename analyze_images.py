from PIL import Image
import os

for f in sorted(os.listdir('pinterest_images')):
    if not f.endswith('.jpg'): continue
    path = os.path.join('pinterest_images', f)
    img = Image.open(path)
    w, h = img.size
    print(f"\n=== Image {f} (size: {w}x{h}) ===")
    
    # Resize to sample colors
    small = img.resize((50, 50)).convert('RGB')
    colors = small.getcolors(2500)
    sorted_colors = sorted(colors, key=lambda x: x[0], reverse=True)
    
    top_hexes = []
    for count, (r, g, b) in sorted_colors:
        hex_code = f"#{r:02X}{g:02X}{b:02X}"
        if not any(abs(r - int(th[1:3], 16)) < 20 and abs(g - int(th[3:5], 16)) < 20 and abs(b - int(th[5:7], 16)) < 20 for th in top_hexes):
            top_hexes.append(hex_code)
        if len(top_hexes) >= 6:
            break
    print("Prominent colors:", top_hexes)
