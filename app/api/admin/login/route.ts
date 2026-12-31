import { NextResponse } from "next/server";
import { ADMIN_PASSCODE, signToken } from "@/lib/server/store";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const passcode = String(body.passcode || "");
  if (passcode !== ADMIN_PASSCODE)
    return NextResponse.json(
      { error: "Código de administrador incorreto." },
      { status: 401 },
    );
  return NextResponse.json({ token: signToken("admin", "admin") });
}
