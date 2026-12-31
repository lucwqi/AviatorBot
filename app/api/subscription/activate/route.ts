import { NextResponse } from "next/server";
import {
  userFromAuthHeader,
  planById,
  ACTIVATION_CODES,
} from "@/lib/server/store";

export async function POST(req: Request) {
  const user = userFromAuthHeader(req);
  if (!user) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const code = String(body.code || "").trim().toUpperCase();
  const planId = String(body.planId || "");
  const plan = planById(planId);

  if (!plan || !(ACTIVATION_CODES[planId] || []).includes(code)) {
    const label = plan ? plan.name : planId;
    const price = plan ? plan.priceKz.toLocaleString("pt-AO") : "";
    return NextResponse.json(
      {
        error: `Código de acesso inválido para o plano ${label} (${price} Kz). Verifique o plano selecionado e tente novamente.`,
      },
      { status: 400 },
    );
  }

  user.subscriptionStatus = "active";
  user.planId = planId;
  user.subscriptionExpiresAt =
    plan.durationDays === null
      ? null
      : new Date(Date.now() + plan.durationDays * 86400000).toISOString();

  return NextResponse.json({
    user,
    message:
      plan.durationDays === null
        ? "Acesso vitalício permanente desbloqueado na sua conta."
        : `Bot conectado com sucesso! Plano ${plan.name} ativado.`,
  });
}
