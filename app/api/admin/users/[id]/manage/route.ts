import { NextResponse } from "next/server";
import { getStore, isAdmin } from "@/lib/server/store";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!isAdmin(req))
    return NextResponse.json({ error: "Acesso admin necessário." }, { status: 401 });

  const { id } = await params;
  const user = getStore().users.get(id);
  if (!user)
    return NextResponse.json({ error: "Utilizador não encontrado." }, { status: 404 });

  const body = await req.json().catch(() => ({}));
  const action = String(body.action || "");
  switch (action) {
    case "activate":
      user.subscriptionStatus = "active";
      if (!user.planId) user.planId = "monthly";
      if (user.planId !== "lifetime" && !user.subscriptionExpiresAt)
        user.subscriptionExpiresAt = new Date(
          Date.now() + 30 * 86400000,
        ).toISOString();
      break;
    case "revoke":
      user.subscriptionStatus = "none";
      user.planId = null;
      user.subscriptionExpiresAt = null;
      break;
    case "block":
      user.blocked = true;
      break;
    case "unblock":
      user.blocked = false;
      break;
    default:
      return NextResponse.json({ error: "Ação inválida." }, { status: 400 });
  }
  return NextResponse.json({ ok: true, user });
}
