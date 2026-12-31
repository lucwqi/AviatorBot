import { NextResponse } from "next/server";
import { getStore, computeStats } from "@/lib/server/store";

export function GET() {
  const { signals } = getStore();
  return NextResponse.json({ signals, stats: computeStats(signals) });
}
