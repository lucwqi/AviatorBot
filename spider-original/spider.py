import re, json, urllib.request, urllib.parse, os

base='https://remix-remix-aviatorbot-angola-6027.ai.studio/'
js=open('orig.js',encoding='utf-8',errors='ignore').read()
css=open('orig.css',encoding='utf-8',errors='ignore').read()
combined=js+css

urls=sorted(set(re.findall(r'https?://[^\s"\'`<>\)]+', combined)))
print('---URLS---')
for u in urls: print(u[:400])

print('\n---ASSET PATHS---')
paths=sorted(set(re.findall(r'["\'`](/[^\s"\'`<>]+\.(?:png|jpe?g|svg|webp|gif|mp4|mp3|woff2?|txt|json))', combined)))
for p in paths: print(p)

print('\n---CSS url()---')
for u in sorted(set(re.findall(r'url\(([^)]+)\)', css))): print(u[:400])

print('\ndata:image', combined.count('data:image'))
print('len js', len(js))

# look for image-like strings
print('\n---IMG STRINGS---')
for m in sorted(set(re.findall(r'[^\s"\'`<>]{0,80}\.(?:png|jpe?g|svg|webp|gif)', combined))):
    print(m[:200])

# Try fetch common paths spider: queued crawls from urls found + html hrefs
html=open('index.html',encoding='utf-8',errors='ignore').read()
extra=sorted(set(re.findall(r'(?:src|href)="([^"]+)"', html)))
print('\nHTML refs', extra)

# Dump all strings that look like urls/paths containing /
candidates=set()
for u in urls:
    if 'fonts.g' not in u and 'w3.org' not in u and 'react' not in u.lower():
        candidates.add(u)
# Try to fetch each candidate host path
os.makedirs('spider_assets', exist_ok=True)
manifest=[]
for u in urls:
    if u.startswith(base) or 'ai.studio' in u:
        manifest.append(u)
print('manifest ai.studio urls', manifest)

# brute force common asset names referenced without extension? dump js segments containing .png etc already done
# Save pretty strings extraction for reconstruction: extract long pt strings
with open('extracted_strings.txt','w',encoding='utf-8') as f:
    strs=re.findall(r'"([^"\\]{4,300})"', js)
    for s in strs:
        if any(ord(c)>2000 for c in s): continue
        f.write(s+'\n---\n')
print('wrote extracted_strings.txt')
