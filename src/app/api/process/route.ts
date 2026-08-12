import { NextResponse } from "next/server";
import { PDFDocument } from "@cantoo/pdf-lib";

export const runtime = "nodejs";

/**
 * Secure processing endpoint.
 * Accepts a PDF, rewrites it, and returns the result.
 * Workers are ephemeral — nothing is persisted.
 */
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ ok: false, error: "Expected multipart form" }, { status: 400 });
  }
  const file = form.get("file");
  const action = String(form.get("action") || "repair");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "Missing file" }, { status: 400 });
  }
  if (file.size > 32 * 1024 * 1024) {
    return NextResponse.json({ ok: false, error: "File exceeds 32MB API limit" }, { status: 413 });
  }

  const bytes = await file.arrayBuffer();
  const src = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, src.getPageIndices());
  pages.forEach((p) => out.addPage(p));
  out.setProducer("Online Converter Hub");
  out.setCreator("Online Converter Hub");
  out.setModificationDate(new Date());
  const data = await out.save({ useObjectStreams: true });

  return new NextResponse(Buffer.from(data), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${action}-${file.name}"`,
      "Cache-Control": "no-store",
      "X-OCH-Pages": String(out.getPageCount()),
      "X-OCH-Retention": "none",
    },
  });
}
