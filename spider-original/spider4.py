import urllib.request, re, json
base='https://remix-remix-aviatorbot-angola-6027.ai.studio'
def get(path):
    req=urllib.request.Request(base+path, headers={'User-Agent':'Mozilla/5.0'})
    try:
        r=urllib.request.urlopen(req,timeout=20)
        data=r.read()
        print(path, r.status, r.headers.get_content_type(), len(data))
        print(data[:4000].decode('utf-8',errors='ignore'))
        print('---')
        return data
    except Exception as e:
        print(path,'ERR',e)
        return b''
get('/api/config')
js=open('orig.js',encoding='utf-8',errors='ignore').read()
apis=sorted(set(re.findall(r'/api/[A-Za-z0-9/_.\-${}]+', js)))
print('API routes in JS:')
for a in apis: print(a)
# fetch strings
for kw in ['/api/','fetch(']:
    print('KW',kw)
    for m in re.finditer(re.escape(kw), js):
        print(js[max(0,m.start()-200):m.start()+300][:500].replace('\n',' '))
        print('---')
        if js.count(kw)>40: break
# tail app code location
idx=js.find('premier-bet')
print('premier idx',idx,'total',len(js))
open('app_tail.js','w',encoding='utf-8').write(js[idx-2000:])
print('wrote app_tail.js from',idx-2000)
