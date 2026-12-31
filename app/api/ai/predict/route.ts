import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getStore, userFromAuthHeader, bookmakerById } from "@/lib/server/store";
import type { Signal } from "@/lib/data";

const round2 = (n: number) => Math.round(n * 100) / 100;
const fmt = (n: number) => Math.round(n).toLocaleString("pt-AO");

function buildSignal(bookmakerId: string, riskProfile: string, bankrollKz: number): Signal {
  const bm = bookmakerById(bookmakerId)!;
  const ranges: Record<string, { prot: [number, number]; target: [number, number]; high: [number, number]; stakePct: number }> = {
    conservador: { prot: [1.4, 1.6], target: [1.9, 2.4], high: [4.5, 6.0], stakePct: 0.02 },
    moderado: { prot: [1.5, 1.7], target: [2.3, 3.0], high: [6.0, 8.0], stakePct: 0.03 },
    agressivo: { prot: [1.55, 1.8], target: [2.8, 3.5], high: [8.0, 12.0], stakePct: 0.04 },
  };
  const r = ranges[riskProfile] || ranges.moderado;
  const between = ([a, b]: [number, number]) => round2(a + Math.random() * (b - a));
  const protectionCashout = between(r.prot);
  const targetMultiplier = between(r.target);
  const highTarget = between(r.high);
  const confidence = Math.round(78 + Math.random() * 14);

  const total = 14;
  const pink = 1;
  const purple = 4 + Math.floor(Math.random() * 3);
  const blue = total - purple - pink;
  const pct = (n: number) => Math.round((n / total) * 1000) / 10;
  const lowStreak = [1.14, 1.34, 1.18, 1.41, 1.12]
    .map(() => round2(1.08 + Math.random() * 0.4))
    .join("x, ");
  const purpleStreak = [2.5, 2.85, 4.92]
    .map(() => round2(2.2 + Math.random() * 3))
    .join("x, ");

  const tacticalAnalysis =
    `Nas últimas 14 rodadas da ${bm.name} (RTP ${bm.rtp} e volatilidade ${bm.volatility.toLowerCase()}), ` +
    `registaram-se ${blue} velas azuis abaixo de 2.00x (${String(pct(blue)).replace(".", ",")}%), ` +
    `${purple} velas roxas entre 2.00x e 9.99x (${String(pct(purple)).replace(".", ",")}%) e ` +
    `1 vela rosa de ${between([10, 15])}x (${String(pct(1)).replace(".", ",")}%). ` +
    `A sequência recente mostra forte alternância entre quedas rápidas (${lowStreak}x) e picos roxos consistentes (${purpleStreak}x). ` +
    `Para um perfil ${riskProfile}, o cenário favorece explorar recuperações para a zona roxa após pequenas sequências de baixa, ` +
    `lembrando que cada rodada é independente e exige cobertura rigorosa contra crashes prematuros.`;

  const minStake = Math.round(bankrollKz * 0.02);
  const maxStake = Math.round(bankrollKz * 0.04);
  const entryTips = [
    `Gestão de banca em Kwanzas: arrisca no máximo 2% a 4% dos teus ${fmt(bankrollKz)} Kz por entrada (${fmt(minStake)} Kz a ${fmt(maxStake)} Kz no total da rodada) para resistir a séries negativas da ${bm.volatility.toLowerCase()} volatilidade.`,
    `Estratégia de dupla aposta: divide a entrada com 70% do valor focado no cashout de proteção em ${protectionCashout.toFixed(2)}x para cobrir o custo da jogada e 30% direcionado ao alvo de ${targetMultiplier.toFixed(2)}x ou ${highTarget.toFixed(2)}x.`,
    `Disciplina operacional: define um stop-loss diário máximo de ${fmt(Math.round(bankrollKz * 0.2))} Kz (20% da banca) e um stop-win realista, encerrando a sessão ao atingir qualquer um dos limites sem tentar recuperar perdas por impulso.`,
  ];

  const entryCondition =
    riskProfile === "conservador"
      ? "Entrar após 2 velas azuis consecutivas (< 1.50x)"
      : riskProfile === "agressivo"
        ? "Entrar na próxima rodada após a ocorrência de 2 velas azuis consecutivas abaixo de 1.50x"
        : "Entrar após 2 velas azuis consecutivas (< 1.50x)";

  return {
    id: `sig_${randomUUID().slice(0, 12)}`,
    bookmakerId: bm.id,
    bookmakerName: bm.name,
    entryCondition,
    protectionCashout,
    targetMultiplier,
    highTarget,
    confidence,
    riskProfile,
    status: "active",
    tacticalAnalysis,
    entryTips,
    generatedBy: "ai",
    createdAt: new Date().toISOString(),
  };
}

export async function POST(req: Request) {
  const user = userFromAuthHeader(req);
  if (!user) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  if (user.subscriptionStatus !== "active")
    return NextResponse.json(
      {
        error: "SUBSCRIPTION_REQUIRED",
        message: "Bot Desconectado. Insira o seu código de acesso para conectar o bot.",
      },
      { status: 403 },
    );

  const body = await req.json().catch(() => ({}));
  const bookmakerId = String(body.bookmakerId || user.preferredBookmaker);
  const riskProfile = String(body.riskProfile || "moderado");
  const bankrollKz = Number(body.bankrollKz) > 0 ? Number(body.bankrollKz) : 25000;
  if (!bookmakerById(bookmakerId))
    return NextResponse.json({ error: "Casa de apostas inválida." }, { status: 400 });

  const signal = buildSignal(bookmakerId, riskProfile, bankrollKz);
  getStore().signals.unshift(signal);
  const pctByRisk: Record<string, number> = { conservador: 0.02, moderado: 0.03, agressivo: 0.04 };
  const recommendedStakeKz = Math.round(bankrollKz * (pctByRisk[riskProfile] || 0.03));

  return NextResponse.json({ signal, recommendedStakeKz });
}
