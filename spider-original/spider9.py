import re
lines=open('app_only.js',encoding='utf-8').read().splitlines()
ranges=[(0,2001),(8783,11168)]
sel=[]
for a,b in ranges:
    for i in range(a,b): sel.append(lines[i])
text='\n'.join(sel)
comps=sorted(set(re.findall(r'\(0,\s*A\.(?:jsx|jsxs)\)\(\s*([A-Za-z_$][\w$.]*)', text)))
print(comps)
# definitions search in full app_only for top-level function/var names used: print lines where 'function <comp>' for each comp not string
full='\n'.join(lines)
for c in comps:
    if '.' in c: continue
    m=re.search(r'(?:function '+c+r'\b|var '+c+r'\b|let '+c+r'\b|const '+c+r'\b)', full)
    print(c, 'def@', full[:m.start()].count('\n')+1 if m else None, full[m.start():m.start()+120].replace('\n',' ') if m else '')
# X definition
for pat in [r'X = su\(', r'\bX=\w+\(', r'var X']:
    m=re.search(pat, full)
    print(pat, m)
# AnimatePresence candidates: look at lines 8935-9030, 9090-9110, 9190-9240 raw already; print identifiers with props mode=
for i,l in enumerate(sel):
    if 'mode:' in l and 'popLayout' in str(sel[i:i+3]):
        print(i,l)
