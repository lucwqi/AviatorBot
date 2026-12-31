import { NextResponse } from "next/server";
import { getStore, isAdmin } from "@/lib/server/store";

export function GET(req: Request) {
  if (!isAdmin(req))
    return NextResponse.json({ error: "Acesso admin necessário." }, { status: 401 });
  const users = [...getStore().users.values()].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  return NextResponse.json({
    metrics: {
      totalUsers: users.length,
      connectedUsers: users.filter((u) => u.subscriptionStatus === "active" && !u.blocked)
        .length,
      disconnectedUsers: users.filter(
        (u) => u.subscriptionStatus !== "active" && !u.blocked,
      ).length,
      blockedUsers: users.filter((u) => u.blocked).length,
    },
    users,
  });
}
