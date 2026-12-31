import { NextResponse } from "next/server";
import { getStore, userFromAuthHeader } from "@/lib/server/store";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = userFromAuthHeader(req);
  if (!user) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  if (user.subscriptionStatus !== "active")
    return NextResponse.json({ error: "Bot conectado necessário." }, { status: 403 });

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const actualMultiplier = Number(body.actualMultiplier);
  if (!Number.isFinite(actualMultiplier) || actualMultiplier < 1)
    return NextResponse.json(
      { error: "Informe um multiplicador válido (mínimo 1.00)." },
      { status: 400 },
    );

  const signal = getStore().signals.find((s) => s.id === id);
  if (!signal)
    return NextResponse.json({ error: "Sinal não encontrado." }, { status: 404 });

  signal.actualMultiplier = actualMultiplier;
  signal.status = actualMultiplier >= signal.protectionCashout ? "win" : "loss";
  return NextResponse.json({ signal });
}
