import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.email || !body?.message) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    id: `msg_${Date.now().toString(36)}`,
    receivedAt: new Date().toISOString(),
  });
}
