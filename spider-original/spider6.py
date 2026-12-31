js=open('orig.js',encoding='utf-8').read()
i=js.find('Ee={')
seg=js[i-25000:i]
open('pre_icons.js','w',encoding='utf-8').write(seg)
print(seg[:2000])
print('---END SEG---')
print(seg[-3000:])
# variables used as jsx components in app_only: (0,A.jsx)(XX,  and (0,A.jsx)(XX.
import re
app=open('app_only.js',encoding='utf-8').read()
# app sections only: lines 1-2000 and 10107-end in file terms; simpler use original js from Ee onwards but restrict before motion? Use app_only selections
lines=app.splitlines()
sel='\n'.join(lines[:2002]+lines[10106:])
comps=sorted(set(re.findall(r'\(0, A\.jsx\)\((\w+)', sel)))
print('jsx comps:',comps)
comps2=sorted(set(re.findall(r'\(0, A\.jsxs\)\((\w+)', sel)))
print('jsxs comps:',comps2)
# also motion components: (0,A.jsx)(something .
# variable assignments Fn=?
