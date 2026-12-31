import re
js=open('orig.js',encoding='utf-8').read()
i=js.find('Ee={')
seg=js[max(0,i-60000):i]
icons=re.findall(r'(\w+)=E\(`([^`]+)`', seg)
print(icons)
# motion variable: search in app_only early for its definition import? In orig, motion is ? variables like 't.motion' ? Check app_only first 200 lines for identifiers used: search jsx motion
app=open('app_only.js',encoding='utf-8').read()
lines=app.splitlines()
sel='\n'.join(lines[:2002]+lines[10106:])
# all identifiers used as component in jsx/jsxs calls
names=sorted(set(re.findall(r'\(0,\s*A\.(?:jsx|jsxs)\)\(([^,]+),', sel)))
print('comps all:',names)
# find definitions of cd, sd, D etc in orig (motion proxies?)
for v in ['cd','sd','D','Oe','ke']:
    for m in re.finditer(r'\b'+v+r'=[^;]{0,200}', js):
        print(v, m.group(0)[:200]); break
