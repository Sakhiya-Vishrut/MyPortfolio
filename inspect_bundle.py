import re
import json

with open('reference_assets/index.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Let's see if there are source maps or string literals
print("JS length:", len(js))
source_mapping = re.findall(r'//# sourceMappingURL=(.+)', js)
print("SourceMappingURL:", source_mapping)

with open('reference_assets/index.css', 'r', encoding='utf-8') as f:
    css = f.read()
print("CSS length:", len(css))
css_mapping = re.findall(r'/\*# sourceMappingURL=(.+)\*/', css)
print("CSS SourceMappingURL:", css_mapping)
