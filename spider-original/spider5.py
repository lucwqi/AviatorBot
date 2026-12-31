import re
js=open('orig.js',encoding='utf-8').read()
for pat in ['premier-bet','function ud','Ee={','AviatorBot Angola','Conecte a sua']:
    print(pat, js.find(pat))
# find start Ee={
i=js.find('Ee={')
print(js[i-500:i+500])
# slice from Ee
open('app_only.js','w',encoding='utf-8').write(js[i:])
print('app_only len', len(js)-i)
# also check icons: lucide names?
for kw in ['Plane','Sparkles','Shield','Zap','TrendingUp','Target','Play','Lock','Unlock','LogOut','Users','Settings','Chevron']:
    print(kw, js.count(kw))
# find svg path d attributes near icons? print segments around 'M12' ?
