import re, os
lines=open('app_only.js',encoding='utf-8').read().splitlines()
# ranges (1-indexed inclusive): 1-2001 and 8784-11168 (exclude createRoot mount line 11169)
part1='\n'.join(lines[0:2001])
part2='\n'.join(lines[8783:11168])
body=part1+'\n'+part2

# --- fixes for mid-declaration slices ---
body=body.replace('Ee = {', 'const BOOKMAKER_LOGOS = {', 1)
body=body.replace('  od = [', 'const RISK_PROFILES = [', 1)
body=re.sub(r'\bod\b', 'RISK_PROFILES', body) if False else body  # handled below carefully

# --- readable renames (component-level only, via jsx-call sites + definitions) ---
def rename_comp(code, old, new):
    code=code.replace(f'function {old}(', f'function {new}(')
    code=re.sub(r'\(0,\s*A\.jsx\)\('+old+r'\b', f'(0,A.jsx)({new}', code)
    code=re.sub(r'\(0,\s*A\.jsxs\)\('+old+r'\b', f'(0,A.jsxs)({new}', code)
    return code

body=rename_comp(body,'j','BookmakerLogo') if False else body
# BookmakerLogo: only exact definition + jsx refs (j is too common as local var)
body=body.replace('function j({ id: e, size: t = `md` })', 'function BookmakerLogo({ id: e, size: t = `md` })')
body=re.sub(r'(\(0,\s*A\.(?:jsx|jsxs)\)\()j\b', r'\1BookmakerLogo', body)

for old,new in [('De','AdminPanel'),('Oe','AuthLanding'),('ke','ActivationCheckout'),('Ne','CommunityHourlyFeed'),('sd','SignalSyncCard'),('cd','OperationalPanel'),('ld','MainPanel')]:
    body=rename_comp(body,old,new)

# root component ud -> default export AviatorApp
body=body.replace('function ud() {', 'export default function AviatorApp() {', 1)

# top-level constants
body=re.sub(r'\bEe\b', 'BOOKMAKER_LOGOS', body)
body=re.sub(r'\bAe\b', 'MEMBER_POOL', body)
body=re.sub(r'\bje\b', 'STAKE_OPTIONS', body)
body=re.sub(r'\bMe\(', 'formatCountdown(', body)
body=re.sub(r'\bod\b', 'RISK_PROFILES', body)

assert 'createRoot' not in body, 'mount line still present'
header = """// @ts-nocheck
'use client';

/**
 * AviatorBot Angola — interface reconstruída a partir do bundle original
 * (spider do HTML/JS/CSS públicos), preservando classes Tailwind, textos,
 * ícones Lucide, animações (framer-motion) e chamadas /api/* exatamente
 * como no site de origem. Nomes minificados originais mantidos nos
 * imports (T = React, A = jsx-runtime, X = motion, vl = AnimatePresence)
 * e nos ícones para preservar o shadowing de escopo do bundle.
 */
import * as T from 'react';
import * as A from 'react/jsx-runtime';
import { motion as X, AnimatePresence as vl } from 'framer-motion';
import {
  ArrowRight as re,
  Award as D,
  Ban as ie,
  BellOff as ae,
  Bell as oe,
  CircleCheck as se,
  Clock as ce,
  KeyRound as le,
  Link2 as ue,
  LoaderCircle as de,
  Lock as fe,
  LogOut as pe,
  Pause as me,
  Play as he,
  Radio as ge,
  RefreshCw as _e,
  Search as ve,
  ShieldCheck as ye,
  TrendingDown as be,
  TrendingUp as xe,
  Unplug as Se,
  Users as O,
  X as k,
} from 'lucide-react';

"""
os.makedirs('components',exist_ok=True)
open('components/AviatorApp.tsx','w',encoding='utf-8').write(header+body+'\n')
print('written components/AviatorApp.tsx lines', (header+body).count('\n'))
print('BookmakerLogo refs', body.count('BookmakerLogo'))
print('Ee leftover', len(re.findall(r'\bEe\b', body)))
