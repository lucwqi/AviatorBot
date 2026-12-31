import { NextResponse } from "next/server";
import { BOOKMAKERS, PLANS } from "@/lib/data";

export function GET() {
  return NextResponse.json({
    bookmakers: BOOKMAKERS,
    plans: PLANS,
    // Dois deploys do mesmo código: entrega (com upsells — omissão) e
    // visualização/demo (UPSELL_ENABLED=false: o login vai directo ao
    // painel, sem o fluxo Servidor Premium + Alavancagem 2x). É lido em
    // runtime, por isso o mesmo build serve os dois ambientes.
    upsellEnabled: process.env.UPSELL_ENABLED !== "false",
  });
}
