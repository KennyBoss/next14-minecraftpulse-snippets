// app/api/vote/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { DateTime } from "luxon";

export async function POST(req: NextRequest) {
  const { serverId } = await req.json();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "0.0.0.0";
  const todayMSK = DateTime.now().setZone("Europe/Moscow").toISODate()!;
  try {
    await db.vote.create({ data: { serverId, ip, day: todayMSK } });
    await db.server.update({ where: { id: serverId }, data: { votes: { increment: 1 } } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, reason: "already_voted" }, { status: 429 });
  }
}
