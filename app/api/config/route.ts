import { NextResponse } from "next/server";
import { BOOKMAKERS, PLANS } from "@/lib/data";

export function GET() {
  return NextResponse.json({ bookmakers: BOOKMAKERS, plans: PLANS });
}
