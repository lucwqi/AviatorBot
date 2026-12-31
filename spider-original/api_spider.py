import urllib.request, json
BASE='https://remix-remix-aviatorbot-angola-6027.ai.studio'
def req(method,path,data=None,token=None):
    body=json.dumps(data).encode() if data is not None else None
    r=urllib.request.Request(BASE+path, data=body, method=method, headers={'Content-Type':'application/json', **({'Authorization':f'Bearer {token}'} if token else {})})
    try:
        resp=urllib.request.urlopen(r,timeout=20)
        txt=resp.read().decode('utf-8')
        print(method,path,resp.status)
        print(txt[:3000]); print('---')
        return json.loads(txt) if txt else {}
    except urllib.error.HTTPError as e:
        txt=e.read().decode('utf-8')
        print(method,path,e.code,txt[:2000]); print('---')
        try: return json.loads(txt)
        except: return {}
    except Exception as e:
        print(method,path,'ERR',e); return {}

cfg=req('GET','/api/config')
daily=req('GET','/api/signals/daily')
feed=req('GET','/api/community/hourly-feed')
# enter
ent=req('POST','/api/auth/enter',{"name":"Teste Spider","bookmakerId":"premier-bet","bookmakerAccountId":"ID849201"})
open('api_enter.json','w',encoding='utf-8').write(json.dumps(ent,ensure_ascii=False,indent=2))
token=ent.get('token')
if token:
    me=req('GET','/api/auth/me',token=token)
    book=req('POST','/api/user/bookmaker',{"bookmakerId":"betano"},token=token)
    act=req('POST','/api/subscription/activate',{"code":"TESTE123","planId":"monthly"},token=token)
    pred=req('POST','/api/ai/predict',{"bookmakerId":"premier-bet","riskProfile":"moderado","bankrollKz":10000},token=token)
    open('api_more.json','w',encoding='utf-8').write(json.dumps({'me':me,'book':book,'act':act,'pred':pred},ensure_ascii=False,indent=2))
    daily2=req('GET','/api/signals/daily')
    # settle first signal?
    sigs=daily2.get('signals') or daily.get('signals') or []
    if sigs:
        sid=sigs[0].get('id')
        st=req('POST',f'/api/signals/{sid}/settle',{"actualMultiplier":2.5},token=token)
# admin tries
for pc in ["admin","ADMIN","123456","aviator2026","ANGOLA2026"]:
    req('POST','/api/admin/login',{"passcode":pc})
print('saved api_enter.json api_more.json')
open('api_daily.json','w',encoding='utf-8').write(json.dumps(daily,ensure_ascii=False,indent=2))
open('api_feed.json','w',encoding='utf-8').write(json.dumps(feed,ensure_ascii=False,indent=2))
open('api_config.json','w',encoding='utf-8').write(json.dumps(cfg,ensure_ascii=False,indent=2))
