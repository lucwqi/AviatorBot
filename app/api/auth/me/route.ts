import { NextResponse } from "next/server";
import { userFromAuthHeader } from "@/lib/server/store";

export function GET(req: Request) {
  const user = userFromAuthHeader(req);
  if (!user) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  return NextResponse.json({ user });
}
