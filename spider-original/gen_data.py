import json, os
cfg=json.load(open('api_config.json',encoding='utf-8'))
daily=json.load(open('api_daily.json',encoding='utf-8'))
feed=json.load(open('api_feed.json',encoding='utf-8'))
pairs=[]
seen=set()
for e in feed['entries']:
    k=(e['memberName'],e['city'])
    if k not in seen:
        seen.add(k); pairs.append({'name':k[0],'city':k[1]})
app=open('app_only.js',encoding='utf-8').read()
# Ae pool already in client component; feed pool uses captured pairs only

def ts(obj):
    return json.dumps(obj,ensure_ascii=False,indent=2)

out=f"""// Dados capturados via spider da API pública original (GET /api/config,
// /api/signals/daily, /api/community/hourly-feed) em 2026-12-31.

export interface Bookmaker {{
  id: string; name: string; shortName: string; domain: string; rtp: string;
  volatility: string; activeWindow: string; accentHex: string;
}}
export interface Plan {{
  id: string; name: string; audience: string; priceKz: number;
  durationDays: number | null; features: string[];
}}
export interface Signal {{
  id: string; bookmakerId: string; bookmakerName: string; entryCondition: string;
  protectionCashout: number; targetMultiplier: number; highTarget: number;
  confidence: number; riskProfile: string; status: string;
  actualMultiplier?: number; tacticalAnalysis: string; entryTips: string[];
  generatedBy: string; createdAt: string;
}}

export const BOOKMAKERS: Bookmaker[] = {ts(cfg['bookmakers'])};

export const PLANS: Plan[] = {ts(cfg['plans'])};

export const SEED_SIGNALS: Signal[] = {ts(daily['signals'])};

export const FEED_NAME_CITY_POOL: {{ name: string; city: string }}[] = {ts(pairs)};
"""
os.makedirs('lib',exist_ok=True)
open('lib/data.ts','w',encoding='utf-8').write(out)
print('ok', len(pairs))
