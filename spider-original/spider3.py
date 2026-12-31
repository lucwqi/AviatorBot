import re
js=open('orig.js',encoding='utf-8',errors='ignore').read()
css=open('orig.css',encoding='utf-8',errors='ignore').read()
# backtick strings
strs=re.findall(r'`([^`\\]{2,400})`', js)
# also double/single quoted
strs2=re.findall(r'"([^"\\]{2,400})"', js)
strs3=re.findall(r"'([^'\\]{2,400})'", js)
allstrs=strs+strs2+strs3
print('counts',len(strs),len(strs2),len(strs3))
# UI-like: contains space and letters, not css class soup? Keep all separate files
open('all_backtick_strings.txt','w',encoding='utf-8').write('\n'.join(strs))
# dedupe
seen=set(); out=[]
for s in allstrs:
    if s not in seen:
        seen.add(s); out.append(s)
open('all_strings_dedup.txt','w',encoding='utf-8').write('\n'.join(out))
print('dedup',len(out))
for s in out:
    # print likely UI copy: contains accented or space sentence, Portuguese words
    if re.search(r'[áéíóúâêôãõçà]|( de | da | do | para | com | em | que | não|Seu|Sua|Entrar|Bet|Angola|Kz|Aviator|plano|Plano|sinal|Sinal|previs|Previs|comprar|Comprar|acess|Acess|grátis|Grátis|VIP|Telegram|WhatsApp|hist|Hist|resultado|Resultado|atualiz|conect|Conect|erro|Erro|sucesso|Sucesso|pagar|Pagamento|preço|Preço|mês|ano)', s):
        print(repr(s))
print('\n---CLASSES unique sample (for tailwind check)---')
# css font families
for m in sorted(set(re.findall(r'font-family:[^;}]+', css)))[:20]:
    print(m)
for m in sorted(set(re.findall(r'--font-[^:;]+:[^;}]+', css)))[:20]:
    print(m)
print(css[:4000])
