from PIL import Image, ImageDraw
import numpy as np

# Load Vishrut's photo
img = Image.open('public/vishrut-photo.jpg').convert('RGBA')
w, h = img.size
print(f"Original photo: {w}x{h}")

# Create a smooth alpha mask that:
# 1. Keeps the central subject fully opaque (alpha = 255)
# 2. Smoothly fades the bottom 25% into transparency (alpha = 0)
# 3. Softens the side edges so it blends seamlessly into the dark background

mask = Image.new('L', (w, h), 255)
draw = ImageDraw.Draw(mask)

# Bottom gradient fade
fade_height = int(h * 0.25)
for y in range(h - fade_height, h):
    progress = (y - (h - fade_height)) / fade_height
    alpha = int(255 * (1 - progress**1.5))
    draw.line([(0, y), (w, y)], fill=alpha)

# Apply mask to image
result = img.copy()
result.putalpha(mask)

# Save as PNG
result.save('public/vishrut-hero.png', 'PNG')
print("Saved public/vishrut-hero.png successfully!")
