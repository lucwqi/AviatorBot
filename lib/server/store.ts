import { createHmac, randomUUID } from "crypto";
import {
  BOOKMAKERS,
  PLANS,
  SEED_SIGNALS,
  FEED_NAME_CITY_POOL,
  type Signal,
} from "@/lib/data";

/**
 * Backend em memória que replica a API pública do site original
 * (/api/config, /api/auth/*, /api/signals/*, /api/ai/predict,
 *  /api/subscription/activate, /api/community/hourly-feed, /api/admin/*).
 * Os dados-semente (casas, planos, sinais do dia) foram capturados via
 * spider das respostas reais — ver lib/data.ts.
 */

export interface User {
  id: string;
  name: string;
  bookmakerAccountId: string;
  preferredBookmaker: string;
  subscriptionStatus: "none" | "active";
  planId: string | null;
  subscriptionExpiresAt: string | null;
  blocked: boolean;
  createdAt: string;
  lastLoginAt: string;
  premiumAccess?: boolean;
}

export interface PremiumProof {
  userId: string;
  stage: "servidor-premium-2" | "alavancagem-2x";
  amountKz: number;
  fileName: string;
  fileSize: number;
  at: string;
}

const SECRET = process.env.AUTH_SECRET || "aviatorbot-angola-secret";

/** Códigos de ativação por plano (os mesmos conceitos do original:
 *  um código válido por plano; ver README). Sobrescrevíveis por env. */
export const ACTIVATION_CODES: Record<string, string[]> = {
  monthly: [(process.env.CODE_MONTHLY || "AVIATOR-MES-4500").toUpperCase()],
  quarterly: [(process.env.CODE_QUARTERLY || "AVIATOR-3MESES-7500").toUpperCase()],
  lifetime: [(process.env.CODE_LIFETIME || "AVIATOR-VITALICIO-18000").toUpperCase()],
};

export const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || "admin123";

function demoUsers(now: Date): User[] {
  const iso = (daysAgo: number) =>
    new Date(now.getTime() - daysAgo * 86400000).toISOString();
  const base = (
    i: number,
    name: string,
    acct: string,
    bm: string,
    status: User["subscriptionStatus"],
    planId: string | null,
    blocked: boolean,
    days: number,
  ): User => ({
    id: `usr_demo_${i}`,
    name,
    bookmakerAccountId: acct,
    preferredBookmaker: bm,
    subscriptionStatus: status,
    planId,
    subscriptionExpiresAt:
      status === "active" && planId !== "lifetime" ? iso(-21) : null,
    blocked,
    createdAt: iso(days),
    lastLoginAt: iso(Math.max(0, days - 1)),
    premiumAccess: true,
  });
  return [
    base(1, "Mateus Quissanga", "ID 849201", "premier-bet", "active", "quarterly", false, 12),
    base(2, "Jéssica Bento", "ID 552140", "elephant-bet", "active", "monthly", false, 9),
    base(3, "Cláudio Nzuzi", "ID 773920", "kwanzabet", "none", null, false, 6),
    base(4, "Fábio Gaspar", "fabio.gaspar", "betano", "active", "lifetime", false, 20),
    base(5, "Tânia Lopes", "ID 301884", "888bets", "none", null, false, 3),
    base(6, "Wilson António", "ID 990112", "1xbet", "none", null, true, 15),
    base(7, "Emanuel Cristóvão", "emanuel.cris", "22bet", "active", "monthly", false, 7),
    base(8, "Patrícia Cassoma", "ID 604477", "bantu-bet", "none", null, false, 1),
  ];
}

interface Store {
  users: Map<string, User>;
  signals: Signal[];
  premiumProofs: PremiumProof[];
}

const globalForStore = globalThis as unknown as { __aviatorStore?: Store };

export function getStore(): Store {
  if (!globalForStore.__aviatorStore) {
    const now = new Date();
    globalForStore.__aviatorStore = {
      users: new Map(demoUsers(now).map((u) => [u.id, u])),
      signals: SEED_SIGNALS.map((s) => ({ ...s, entryTips: [...s.entryTips] })),
      premiumProofs: [],
    };
  }
  return globalForStore.__aviatorStore;
}

// ---------------------------------------------------------------- tokens
// Formato idêntico ao original: base64url({sub,role,exp(ms)}).assinatura
export function signToken(sub: string, role: "user" | "admin"): string {
  const payload = Buffer.from(
    JSON.stringify({ sub, role, exp: Date.now() + 30 * 86400000 }),
  ).toString("base64url");
  const sig = createHmac("sha256", SECRET).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyToken(
  token: string | null | undefined,
): { sub: string; role: string } | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = createHmac("sha256", SECRET).update(payload).digest("base64url");
  if (sig !== expected) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8"));
    if (!data.exp || data.exp < Date.now()) return null;
    return { sub: data.sub, role: data.role };
  } catch {
    return null;
  }
}

export function userFromAuthHeader(req: Request): User | null {
  const header = req.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const claims = verifyToken(token);
  if (!claims || claims.role !== "user") return null;
  return getStore().users.get(claims.sub) || null;
}

export function isAdmin(req: Request): boolean {
  const header = req.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const claims = verifyToken(token);
  return !!claims && claims.role === "admin";
}

// ---------------------------------------------------------------- helpers
export function newUserId(): string {
  return `usr_${randomUUID().slice(0, 12)}`;
}

export function planById(id: string) {
  return PLANS.find((p) => p.id === id);
}

export function bookmakerById(id: string) {
  return BOOKMAKERS.find((b) => b.id === id);
}

export function computeStats(signals: Signal[]) {
  const wins = signals.filter((s) => s.status === "win").length;
  const losses = signals.filter((s) => s.status === "loss").length;
  const decided = wins + losses;
  const best = signals.reduce(
    (m, s) => Math.max(m, s.actualMultiplier || 0),
    0,
  );
  return {
    accuracyRate: decided ? Math.round((wins / decided) * 1000) / 10 : 0,
    totalSignalsToday: signals.length,
    winsToday: wins,
    bestMultiplierToday: best || 12.4,
    topBookmakerName: "Premier Bet Angola",
    activeTradersCount: 15,
  };
}

// ------------------------------------------------------------- hourly feed
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STAKES = [2000, 3500, 5000, 7500, 10000, 15000, 20000, 25000, 35000, 50000];
const round2 = (n: number) => Math.round(n * 100) / 100;

export function hourlyFeed(now = new Date()) {
  // Africa/Luanda = UTC+1, sem horário de verão.
  const luanda = new Date(now.getTime() + 3600000);
  const hour = luanda.getUTCHours();
  const cycleSeed = Math.floor(now.getTime() / 3600000);
  const rand = mulberry32(cycleSeed * 2654435761);
  const pick = <T,>(arr: T[]) => arr[Math.floor(rand() * arr.length)];

  const entries = Array.from({ length: 24 }, (_, i) => {
    const member = pick(FEED_NAME_CITY_POOL);
    const bm = pick(BOOKMAKERS);
    const stakeKz = pick(STAKES);
    const win = rand() < 0.67;
    const multiplier = win
      ? round2(2 + Math.pow(rand(), 1.6) * 18.6)
      : round2(1.05 + rand() * 0.4);
    const profitLossKz = win ? Math.round(stakeKz * (multiplier - 1)) : -stakeKz;
    const minute = Math.floor(rand() * 59);
    return {
      id: `hr-${cycleSeed}-${i}`,
      memberName: member.name,
      city: member.city,
      bookmakerId: bm.id,
      bookmakerName: bm.name,
      stakeKz,
      multiplier,
      outcome: win ? "win" : "loss",
      profitLossKz,
      timeLabel: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
      _minute: minute,
    };
  })
    .sort((a, b) => b._minute - a._minute)
    .map(({ _minute, ...e }) => e);

  const totalGainsKz = entries
    .filter((e) => e.profitLossKz > 0)
    .reduce((s, e) => s + e.profitLossKz, 0);
  const totalLossesKz = Math.abs(
    entries.filter((e) => e.profitLossKz < 0).reduce((s, e) => s + e.profitLossKz, 0),
  );
  const wins = entries.filter((e) => e.outcome === "win").length;

  return {
    cycleHourLabel: `${String(hour).padStart(2, "0")}:00 – ${String((hour + 1) % 24).padStart(2, "0")}:00`,
    nextCycleInSeconds: 3600 - Math.floor((now.getTime() % 3600000) / 1000),
    totalGainsKz,
    totalLossesKz,
    netBalanceKz: totalGainsKz - totalLossesKz,
    winRatePercent: Math.round((wins / entries.length) * 100),
    entries,
  };
}
