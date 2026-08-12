import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.email || !body?.name || !body?.password) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    user: {
      email: body.email,
      name: body.name,
      plan: body.plan || "free",
    },
  });
}
