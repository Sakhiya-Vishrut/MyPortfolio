import urllib.request
import os
import re

base = 'https://portfolio-site-677.app.orvisai.com'
os.makedirs('reference_assets', exist_ok=True)

def fetch(path, save_as):
    url = base + path if path.startswith('/') else path
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            data = resp.read()
        with open(save_as, 'wb') as f:
            f.write(data)
        print(f"Saved {save_as} ({len(data)} bytes)")
        return data
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None

css = fetch('/assets/index-C_wE_llZ.css', 'reference_assets/index.css')
js = fetch('/assets/index-Dy7rtxk6.js', 'reference_assets/index.js')
fetch('/favicon.svg', 'reference_assets/favicon.svg')
fetch('/manifest.webmanifest', 'reference_assets/manifest.webmanifest')
fetch('/og-image.jpg', 'reference_assets/og-image.jpg')

if js:
    text = js.decode('utf-8', errors='ignore')
    matches = re.findall(r'["\'](/assets/[^"\']+\.(?:png|jpg|jpeg|svg|webp|gif|woff|woff2|ttf))["\']', text)
    matches += re.findall(r'["\'](\./assets/[^"\']+\.(?:png|jpg|jpeg|svg|webp|gif|woff|woff2|ttf))["\']', text)
    matches += re.findall(r'["\'](assets/[^"\']+\.(?:png|jpg|jpeg|svg|webp|gif|woff|woff2|ttf))["\']', text)
    for m in set(matches):
        p = m if m.startswith('/') else ('/' + m.lstrip('.'))
        if not p.startswith('/'):
            p = '/' + p
        fname = os.path.basename(p)
        fetch(p, f'reference_assets/{fname}')

if css:
    css_text = css.decode('utf-8', errors='ignore')
    matches_css = re.findall(r'url\([\'"]?([^)]+?)[\'"]?\)', css_text)
    for m in set(matches_css):
        if 'data:' in m:
            continue
        p = m if m.startswith('/') else ('/' + m.lstrip('.'))
        if not p.startswith('/'):
            p = '/' + p
        fname = os.path.basename(p)
        fetch(p, f'reference_assets/{fname}')

print("Done downloading assets.")
