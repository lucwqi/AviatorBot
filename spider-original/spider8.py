lines=open('app_only.js',encoding='utf-8').read().splitlines()
ranges=[(0,2002),(8803,11169)]
sel=[]
for a,b in ranges:
    for i in range(a,b):
        sel.append((i+1,lines[i]))
for n,l in sel:
    if 'initial:' in l or 'exit:' in l:
        # search backwards up to 6 lines for jsx comp
        ctx=sel[max(0,n-8):n]
        print('LINE',n,l.strip())
        for cn,cl in ctx:
            if 'A.jsx' in cl or 'A.jsxs' in cl:
                print('  ctx',cn,cl.strip()[:200])
# definitions of FramerMotion components in orig around sd/cd: search for assignments before 8804 in app_only: e.g. 'xa=' ?
print('--- search motion var defs in orig js ---')
import re
js=open('orig.js',encoding='utf-8').read()
for m in re.finditer(r'motion', js):
    print(js[max(0,m.start()-100):m.start()+150].replace('\n',' ')[:250]); break
# In app_only lines 2003-8803 is motion lib; find exported vars used in app: look at lines around where cd/sd defined headers (function sd line 8804) preceding 50 lines
for i in range(8750,8804):
    print(i+1, lines[i][:200])
