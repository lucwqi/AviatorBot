import re, urllib.request, os
base='https://remix-remix-aviatorbot-angola-6027.ai.studio'
js=open('orig.js',encoding='utf-8',errors='ignore').read()
css=open('orig.css',encoding='utf-8',errors='ignore').read()

# download 8 images
imgs=sorted(set(re.findall(r'["\'`](/assets/aistudio/[^\s"\'`<>]+\.(?:png|jpe?g|svg|webp|gif))', js)))
print(imgs)
os.makedirs('downloaded_assets',exist_ok=True)
for p in imgs:
    url=base+p
    name=p.split('/')[-1]
    dest=os.path.join('downloaded_assets',name)
    req=urllib.request.Request(url, headers={'User-Agent':'Mozilla/5.0'})
    try:
        data=urllib.request.urlopen(req,timeout=30).read()
        open(dest,'wb').write(data)
        print('OK',name,len(data))
    except Exception as e:
        print('FAIL',url,e)

# links: wa.me, telegram, http strings split? In minified JS urls may be constructed
print('\n---wa/telegram/http fragments---')
for kw in ['wa.me','whatsapp','telegram','t.me','instagram','facebook','href','https']:
    idx=[m.start() for m in re.finditer(kw, js, re.I)]
    print(kw, len(idx))
    for i in idx[:10]:
        print(js[max(0,i-120):i+200].replace('\n',' ')[:320])
        print('---')

# strings file size check portuguese content
txt=open('extracted_strings.txt',encoding='utf-8').read()
print('\nextracted len',len(txt))
# print strings containing space and accent or capital sentence-ish, likely UI copy
candidates=[]
for s in re.findall(r'"([^"\\]{3,300})"', js):
    if ' ' in s and len(s)>12 and not s.startswith('.') and 'px' not in s and 'svg' not in s.lower():
        # heuristic: contains letter
        if any(c.isalpha() for c in s):
            candidates.append(s)
# dedupe preserve
seen=set(); out=[]
for c in candidates:
    if c not in seen:
        seen.add(c); out.append(c)
open('ui_strings.txt','w',encoding='utf-8').write('\n'.join(out))
print('ui_strings',len(out))
for c in out[:200]:
    print(repr(c))
