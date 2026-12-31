import { NextResponse } from "next/server";
import { hourlyFeed } from "@/lib/server/store";

export function GET() {
  return NextResponse.json(hourlyFeed());
}
