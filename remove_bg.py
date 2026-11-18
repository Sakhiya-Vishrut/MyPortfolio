from rembg import remove, new_session
from PIL import Image, ImageFilter
import numpy as np

print("Loading photo...")
input_img = Image.open('public/vishrut-photo.jpg')

print("Removing background with u2netp...")
session = new_session('u2netp')
output_img = remove(input_img, session=session)

output_img = output_img.convert('RGBA')
w, h = output_img.size

# Feather the bottom 12% so it blends into .home__shadow
r, g, b, a = output_img.split()
alpha = np.array(a, dtype=np.float32)

fade_h = int(h * 0.12)
for y in range(h - fade_h, h):
    ratio = (h - 1 - y) / fade_h
    alpha[y, :] = alpha[y, :] * (ratio ** 1.3)

output_img.putalpha(Image.fromarray(alpha.astype(np.uint8)))
output_img.save('public/vishrut-hero.png', 'PNG')
print(f"Hero transparent cutout saved: {w}x{h} -> public/vishrut-hero.png")

# Also create a circular portrait headshot for the About section!
# Crop around upper torso and head (top 55%)
headshot = output_img.crop((int(w * 0.05), 0, int(w * 0.95), int(h * 0.58)))
hw, hh = headshot.size
headshot.save('public/vishrut-about.png', 'PNG')
print(f"About headshot cutout saved: {hw}x{hh} -> public/vishrut-about.png")
