"""Turn dist-single/index.html into a page body for the private Claude preview (the host adds its own <html>/<head>)."""
import re, sys
s = open(sys.argv[1], encoding='utf-8').read()
s = re.sub(r'<!doctype html>\s*', '', s, flags=re.I)
for t in ['<html lang="en">', '</html>', '<head>', '</head>', '<body>', '</body>']:
    s = s.replace(t, '')
s = s.replace('<meta charset="utf-8">', '').replace('<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">', '')
s = s.strip()
# title first, within the first 8 KB
m = re.search(r'<title>.*?</title>', s)
s = m.group(0) + '\n' + s.replace(m.group(0), '', 1)
open(sys.argv[2], 'w', encoding='utf-8').write(s)
print(len(s))
