import { NextResponse } from "next/server";
import { userFromAuthHeader, bookmakerById } from "@/lib/server/store";

export async function POST(req: Request) {
  const user = userFromAuthHeader(req);
  if (!user) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const bookmakerId = String(body.bookmakerId || "");
  if (!bookmakerById(bookmakerId))
    return NextResponse.json({ error: "Casa de apostas inválida." }, { status: 400 });
  user.preferredBookmaker = bookmakerId;
  return NextResponse.json({ user });
}
