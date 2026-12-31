import { NextResponse } from "next/server";
import { getStore, signToken, newUserId, bookmakerById, type User } from "@/lib/server/store";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name || "").trim();
  const bookmakerId = String(body.bookmakerId || "");
  const bookmakerAccountId = String(body.bookmakerAccountId || "").trim();

  if (!name) return NextResponse.json({ error: "Informe o seu nome." }, { status: 400 });
  if (!bookmakerById(bookmakerId))
    return NextResponse.json({ error: "Casa de apostas inválida." }, { status: 400 });
  if (!bookmakerAccountId)
    return NextResponse.json(
      { error: "Informe o ID ou utilizador da sua conta na casa de apostas." },
      { status: 400 },
    );

  const store = getStore();
  const now = new Date().toISOString();
  let user = [...store.users.values()].find(
    (u) => u.name === name && u.bookmakerAccountId === bookmakerAccountId,
  );
  if (!user) {
    user = {
      id: newUserId(),
      name,
      bookmakerAccountId,
      preferredBookmaker: bookmakerId,
      subscriptionStatus: "none",
      planId: null,
      subscriptionExpiresAt: null,
      blocked: false,
      createdAt: now,
      lastLoginAt: now,
      premiumAccess: false,
    };
    store.users.set(user.id, user);
  } else {
    user.lastLoginAt = now;
    user.preferredBookmaker = bookmakerId;
  }

  return NextResponse.json({ token: signToken(user.id, "user"), user });
}
