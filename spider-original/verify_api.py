import urllib.request, json
BASE='http://localhost:3000'
def req(method,path,data=None,token=None):
    body=json.dumps(data).encode() if data is not None else None
    r=urllib.request.Request(BASE+path, data=body, method=method, headers={'Content-Type':'application/json', **({'Authorization':f'Bearer {token}'} if token else {})})
    try:
        resp=urllib.request.urlopen(r,timeout=15)
        txt=resp.read().decode('utf-8')
        print(method,path,resp.status, txt[:600].replace('\n',' ')); print('---')
        return json.loads(txt) if txt else {}
    except urllib.error.HTTPError as e:
        txt=e.read().decode('utf-8')
        print(method,path,e.code,txt[:600]); print('---')
        try: return json.loads(txt)
        except: return {}
    except Exception as e:
        print(method,path,'ERR',repr(e)); return {}

cfg=req('GET','/api/config')
print('bookmakers',len(cfg.get('bookmakers',[])),'plans',[p['name'] for p in cfg.get('plans',[])])
orig=json.load(open('api_config.json',encoding='utf-8'))
print('config identical:', cfg==orig)
daily=req('GET','/api/signals/daily')
print('signals',len(daily.get('signals',[])),'stats',daily.get('stats'))
ent=req('POST','/api/auth/enter',{"name":"Clone Teste","bookmakerId":"premier-bet","bookmakerAccountId":"ID849201"})
h=req('GET','/api/community/hourly-feed')
print('feed keys',list(h.keys()),'entries',len(h.get('entries',[])),'cycle',h.get('cycleHourLabel'),'next',h.get('nextCycleInSeconds'))
token=ent.get('token')
if token:
    me=req('GET','/api/auth/me',token=token)
    bad=req('POST','/api/subscription/activate',{"code":"ERRADO","planId":"monthly"},token=token)
    ok=req('POST','/api/subscription/activate',{"code":"AVIATOR-MES-4500","planId":"monthly"},token=token)
    pred=req('POST','/api/ai/predict',{"bookmakerId":"premier-bet","riskProfile":"moderado","bankrollKz":25000},token=token)
    sig=(pred.get('signal') or {})
    print('predict signal keys',sorted(sig.keys()),'stake',pred.get('recommendedStakeKz'))
    if sig.get('id'):
        st=req('POST',f"/api/signals/{sig['id']}/settle",{"actualMultiplier":2.5},token=token)
adm=req('POST','/api/admin/login',{"passcode":"admin123"})
at=adm.get('token')
if at:
    ov=req('GET','/api/admin/overview',token=at)
    print('admin metrics',ov.get('metrics'))
    users=ov.get('users',[])
    if users:
        mg=req('POST',f"/api/admin/users/{users[0]['id']}/manage",{"action":"revoke"},token=at)
