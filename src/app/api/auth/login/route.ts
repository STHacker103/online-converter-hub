import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.email || !body?.password || String(body.password).length < 6) {
    return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    token: `och_${Buffer.from(body.email).toString("base64url")}`,
    user: {
      email: body.email,
      name: String(body.email).split("@")[0],
      plan: "free",
    },
  });
}
