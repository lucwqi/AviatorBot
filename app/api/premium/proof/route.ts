import { NextResponse } from "next/server";
import { getStore, userFromAuthHeader } from "@/lib/server/store";

export async function POST(req: Request) {
  const user = userFromAuthHeader(req);
  if (!user) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const stage = body.stage === "alavancagem-2x" ? "alavancagem-2x" : "servidor-premium-2";
  const amountKz = Number(body.amountKz) || 0;
  const fileName = String(body.fileName || "").slice(0, 200);
  const fileSize = Number(body.fileSize) || 0;

  if (!fileName) {
    return NextResponse.json(
      { error: "Anexa primeiro o comprovativo do pagamento." },
      { status: 400 },
    );
  }

  const store = getStore();
  store.premiumProofs.push({
    userId: user.id,
    stage,
    amountKz,
    fileName,
    fileSize,
    at: new Date().toISOString(),
  });

  // Só depois do passo da alavancagem 2x é que a conta fica com acesso
  // ao Servidor Premium 2 e entra no painel.
  if (stage === "alavancagem-2x") user.premiumAccess = true;

  return NextResponse.json({ ok: true, user });
}
