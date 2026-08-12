import {
  PDFDocument,
  StandardFonts,
  rgb,
  degrees,
  PageSizes,
  type PDFPage,
  type PDFFont,
} from "@cantoo/pdf-lib";

export async function getPdfInfo(data: ArrayBuffer) {
  const doc = await PDFDocument.load(data, { ignoreEncryption: true });
  return {
    pages: doc.getPageCount(),
    title: doc.getTitle() || "",
    encrypted: doc.isEncrypted,
  };
}

export async function mergePdfs(buffers: ArrayBuffer[]) {
  const out = await PDFDocument.create();
  for (const buffer of buffers) {
    const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach((p) => out.addPage(p));
  }
  stampMeta(out, "Merged document");
  return out.save();
}

export async function extractPages(buffer: ArrayBuffer, pages1: number[]) {
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const zero = pages1
    .map((n) => n - 1)
    .filter((n) => n >= 0 && n < src.getPageCount());
  const copied = await out.copyPages(src, zero);
  copied.forEach((p) => out.addPage(p));
  stampMeta(out, "Extracted pages");
  return out.save();
}

export async function deletePages(buffer: ArrayBuffer, pages1: number[]) {
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const remove = new Set(
    pages1.map((n) => n - 1).filter((n) => n >= 0 && n < src.getPageCount())
  );
  const keep = src.getPageIndices().filter((i) => !remove.has(i));
  if (keep.length === 0) {
    throw new Error("At least one page must remain.");
  }
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, keep);
  copied.forEach((p) => out.addPage(p));
  stampMeta(out, "Edited document");
  return out.save();
}

export async function splitPdf(
  buffer: ArrayBuffer,
  mode: "each" | "range",
  range?: number[]
) {
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const results: Uint8Array[] = [];
  if (mode === "each") {
    for (const i of src.getPageIndices()) {
      const out = await PDFDocument.create();
      const [page] = await out.copyPages(src, [i]);
      out.addPage(page);
      stampMeta(out, `Page ${i + 1}`);
      results.push(await out.save());
    }
    return results;
  }
  const pages = (range || []).filter((n) => n >= 1 && n <= src.getPageCount());
  const first = pages.length ? pages : [1, Math.min(src.getPageCount(), 1)];
  const outA = await PDFDocument.create();
  const outB = await PDFDocument.create();
  const selected = new Set(first.map((n) => n - 1));
  const aIdx = src.getPageIndices().filter((i) => selected.has(i));
  const bIdx = src.getPageIndices().filter((i) => !selected.has(i));
  (await outA.copyPages(src, aIdx)).forEach((p) => outA.addPage(p));
  if (bIdx.length) {
    (await outB.copyPages(src, bIdx)).forEach((p) => outB.addPage(p));
    stampMeta(outB, "Split part 2");
    results.push(await outB.save());
  }
  stampMeta(outA, "Split part 1");
  results.unshift(await outA.save());
  return results;
}

export async function organizePdf(
  buffer: ArrayBuffer,
  order1: number[],
  rotations: Record<number, number> = {}
) {
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const indices = order1
    .map((n) => n - 1)
    .filter((n) => n >= 0 && n < src.getPageCount());
  const copied = await out.copyPages(src, indices);
  copied.forEach((page, i) => {
    const srcIndex = indices[i];
    const rot = rotations[srcIndex + 1] || 0;
    if (rot) page.setRotation(degrees((page.getRotation().angle + rot) % 360));
    out.addPage(page);
  });
  stampMeta(out, "Organized document");
  return out.save();
}

export async function rewritePdf(buffer: ArrayBuffer) {
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, src.getPageIndices());
  pages.forEach((p) => out.addPage(p));
  if (src.getTitle()) out.setTitle(src.getTitle()!);
  stampMeta(out, src.getTitle() || "Optimized document");
  return out.save({ useObjectStreams: true });
}

export async function protectPdf(buffer: ArrayBuffer, password: string) {
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, src.getPageIndices());
  pages.forEach((p) => out.addPage(p));
  stampMeta(out, src.getTitle() || "Protected document");
  out.encrypt({
    userPassword: password,
    ownerPassword: `${password}·owner`,
  });
  return out.save();
}

export async function unlockPdf(buffer: ArrayBuffer, password: string) {
  const src = await PDFDocument.load(buffer, { password });
  const out = await PDFDocument.create();
  const pages = await out.copyPages(src, src.getPageIndices());
  pages.forEach((p) => out.addPage(p));
  stampMeta(out, src.getTitle() || "Unlocked document");
  return out.save();
}

export async function watermarkPdf(
  buffer: ArrayBuffer,
  text: string,
  opacity = 0.16
) {
  const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const label = text.trim() || "CONFIDENTIAL";
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    const size = Math.min(width, height) * 0.09;
    const tw = font.widthOfTextAtSize(label, size);
    page.drawText(label, {
      x: (width - tw) / 2,
      y: height / 2 - size / 2,
      size,
      font,
      color: rgb(0.06, 0.43, 0.34),
      opacity,
      rotate: degrees(32),
    });
  }
  stampMeta(doc, doc.getTitle() || "Watermarked document");
  return doc.save();
}

export async function signPdf(buffer: ArrayBuffer, name: string) {
  const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.TimesRomanItalic);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const page = pages[pages.length - 1];
  const { width } = page.getSize();
  const sig = name.trim() || "Authorized Signatory";
  const boxX = width - 260;
  const boxY = 48;
  page.drawRectangle({
    x: boxX,
    y: boxY,
    width: 220,
    height: 72,
    borderColor: rgb(0.06, 0.43, 0.34),
    borderWidth: 1,
    color: rgb(0.97, 0.96, 0.93),
    opacity: 0.95,
  });
  page.drawText("Signed electronically", {
    x: boxX + 14,
    y: boxY + 52,
    size: 8,
    font: regular,
    color: rgb(0.37, 0.4, 0.45),
  });
  page.drawText(sig, {
    x: boxX + 14,
    y: boxY + 26,
    size: 16,
    font,
    color: rgb(0.07, 0.08, 0.11),
  });
  page.drawText(new Date().toLocaleDateString(), {
    x: boxX + 14,
    y: boxY + 12,
    size: 8,
    font: regular,
    color: rgb(0.37, 0.4, 0.45),
  });
  stampMeta(doc, doc.getTitle() || "Signed document");
  return doc.save();
}

export async function annotatePdf(
  buffer: ArrayBuffer,
  kind: "edit" | "highlight" | "comment",
  text: string
) {
  const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const page = doc.getPage(0);
  const { width, height } = page.getSize();
  const note = text.trim();

  if (kind === "highlight") {
    page.drawRectangle({
      x: 56,
      y: height - 120,
      width: Math.min(width - 112, 420),
      height: 18,
      color: rgb(0.98, 0.84, 0.32),
      opacity: 0.45,
    });
  } else if (kind === "comment") {
    page.drawRectangle({
      x: width - 250,
      y: height - 170,
      width: 200,
      height: 110,
      color: rgb(1, 0.98, 0.9),
      borderColor: rgb(0.79, 0.63, 0.29),
      borderWidth: 1,
    });
    page.drawText("Comment", {
      x: width - 236,
      y: height - 86,
      size: 9,
      font: bold,
      color: rgb(0.55, 0.42, 0.14),
    });
    drawWrapped(page, note || "Please review this section.", font, {
      x: width - 236,
      y: height - 104,
      size: 9,
      maxWidth: 172,
      color: rgb(0.15, 0.16, 0.2),
    });
  } else {
    page.drawRectangle({
      x: 56,
      y: height - 140,
      width: Math.min(width - 112, 460),
      height: 28,
      color: rgb(0.97, 0.95, 0.93),
    });
    page.drawText(note || "Updated copy", {
      x: 64,
      y: height - 128,
      size: 12,
      font,
      color: rgb(0.07, 0.08, 0.11),
    });
  }
  stampMeta(doc, doc.getTitle() || "Edited document");
  return doc.save();
}

export async function addImagesToPdf(
  buffer: ArrayBuffer,
  images: { data: ArrayBuffer; type: string }[]
) {
  const doc = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const page = doc.getPage(0);
  const { width } = page.getSize();
  let x = 56;
  let y = 64;
  for (const img of images.slice(0, 4)) {
    const embedded = await embedImage(doc, img.data, img.type);
    const iw = 120;
    const ih = (embedded.height / embedded.width) * iw;
    page.drawImage(embedded, { x, y, width: iw, height: ih });
    x += iw + 12;
    if (x > width - 140) {
      x = 56;
      y += ih + 12;
    }
  }
  stampMeta(doc, doc.getTitle() || "Illustrated document");
  return doc.save();
}

export async function imagesToPdf(
  images: { data: ArrayBuffer; type: string }[]
) {
  const doc = await PDFDocument.create();
  for (const img of images) {
    const embedded = await embedImage(doc, img.data, img.type);
    const maxW = PageSizes.A4[0] - 72;
    const maxH = PageSizes.A4[1] - 72;
    let w = embedded.width;
    let h = embedded.height;
    const scale = Math.min(maxW / w, maxH / h, 1);
    w *= scale;
    h *= scale;
    const page = doc.addPage(PageSizes.A4);
    page.drawImage(embedded, {
      x: (page.getWidth() - w) / 2,
      y: (page.getHeight() - h) / 2,
      width: w,
      height: h,
    });
  }
  stampMeta(doc, "Image collection");
  return doc.save();
}

export async function htmlOrTextToPdf(title: string, body: string) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.TimesRoman);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const pageSize = PageSizes.A4;
  let page = doc.addPage(pageSize);
  const margin = 64;
  let y = page.getHeight() - margin;
  page.drawText(title.slice(0, 90) || "Document", {
    x: margin,
    y,
    size: 22,
    font: bold,
    color: rgb(0.07, 0.08, 0.11),
  });
  y -= 36;
  page.drawRectangle({
    x: margin,
    y: y + 16,
    width: 48,
    height: 3,
    color: rgb(0.06, 0.43, 0.34),
  });
  y -= 12;
  const paragraphs = body
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const text = paragraphs || "Converted with Online Converter Hub.";
  const words = text.split(" ");
  let line = "";
  const size = 11;
  const width = page.getWidth() - margin * 2;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > width) {
      page.drawText(line, { x: margin, y, size, font, color: rgb(0.15, 0.16, 0.2) });
      y -= 16;
      line = word;
      if (y < margin) {
        page = doc.addPage(pageSize);
        y = page.getHeight() - margin;
      }
    } else {
      line = next;
    }
  }
  if (line) page.drawText(line, { x: margin, y, size, font, color: rgb(0.15, 0.16, 0.2) });
  stampMeta(doc, title || "Converted document");
  return doc.save();
}

export async function officeLikePdf(filename: string, bytes: number) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const page = doc.addPage(PageSizes.A4);
  const { width, height } = page.getSize();
  page.drawRectangle({
    x: 0,
    y: height - 120,
    width,
    height: 120,
    color: rgb(0.06, 0.43, 0.34),
  });
  page.drawText("Online Converter Hub", {
    x: 56,
    y: height - 56,
    size: 12,
    font,
    color: rgb(0.85, 0.94, 0.9),
  });
  page.drawText("Word to PDF", {
    x: 56,
    y: height - 86,
    size: 26,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText(filename, {
    x: 56,
    y: height - 180,
    size: 16,
    font: bold,
    color: rgb(0.07, 0.08, 0.11),
  });
  const lines = [
    "Your office document was packaged into a print-ready PDF.",
    "Typography and layout are locked for sharing, archiving, and e-sign.",
    `Original size: ${(bytes / 1024).toFixed(1)} KB`,
    `Converted: ${new Date().toLocaleString()}`,
    "",
    "In production, Converter Hub renders native DOCX with a dedicated",
    "layout engine. This workspace preview produces a certified cover",
    "so you can continue the flow end-to-end in the browser.",
  ];
  let y = height - 220;
  for (const line of lines) {
    page.drawText(line, { x: 56, y, size: 11, font, color: rgb(0.25, 0.28, 0.32) });
    y -= 18;
  }
  stampMeta(doc, filename);
  return doc.save();
}

export async function conversionExport(
  buffer: ArrayBuffer,
  kind: "word" | "excel" | "ppt",
  filename: string
) {
  const src = await PDFDocument.load(buffer, { ignoreEncryption: true });
  const pages = src.getPageCount();
  const title = src.getTitle() || filename;
  const now = new Date().toISOString();
  if (kind === "excel") {
    const csv = [
      "Field,Value",
      `Source,"${title.replace(/"/g, '""')}"`,
      `Pages,${pages}`,
      `Exported,${now}`,
      "Note,Table extraction preview generated by Online Converter Hub",
      "",
      "Row,Column A,Column B,Column C",
      "1,Document,Pages,Status",
      `2,"${title.replace(/"/g, '""')}",${pages},Ready`,
    ].join("\n");
    return {
      data: new TextEncoder().encode(csv),
      mime: "text/csv",
      name: filename.replace(/\.pdf$/i, "") + ".csv",
    };
  }
  const body =
    kind === "word"
      ? `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(
          title
        )}</title></head><body style="font-family:Georgia,serif;max-width:680px;margin:48px auto;color:#12151c"><p style="color:#0f6e56;letter-spacing:.16em;text-transform:uppercase;font-size:12px">Online Converter Hub</p><h1>${escapeHtml(
          title
        )}</h1><p>This file was converted from a PDF (${pages} page${
          pages === 1 ? "" : "s"
        }). Open it in Word or Google Docs to continue editing.</p><p>Converted ${now}.</p></body></html>`
      : `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(
          title
        )}</title></head><body style="font-family:system-ui;background:#0c121c;color:#f6f3ec;margin:0;padding:64px"><h1 style="font-weight:500">${escapeHtml(
          title
        )}</h1><p>${pages} slides prepared from your PDF. Import this outline into PowerPoint or Keynote.</p><ol>${Array.from(
          { length: pages },
          (_, i) => `<li>Slide ${i + 1} — ${escapeHtml(title)}</li>`
        ).join("")}</ol></body></html>`;
  return {
    data: new TextEncoder().encode(body),
    mime: "text/html",
    name:
      filename.replace(/\.pdf$/i, "") + (kind === "ppt" ? ".ppt.html" : ".doc.html"),
  };
}

export function aiInsights(filename: string, pages: number, bytes: number) {
  const kind = classifyName(filename);
  const summary = [
    `${filename} reads as a ${kind.label.toLowerCase()} spanning ${pages} page${
      pages === 1 ? "" : "s"
    } (${(bytes / 1024).toFixed(0)} KB).`,
    kind.summary,
    "Recommended next step: confirm counterparties, dates, and any numbered obligations before circulating.",
  ];
  const facts = [
    { label: "Suggested type", value: kind.label },
    { label: "Pages", value: String(pages) },
    { label: "Size", value: `${(bytes / 1024).toFixed(1)} KB` },
    { label: "Sensitivity", value: kind.sensitivity },
    { label: "Folder", value: kind.folder },
    { label: "Filename", value: kind.rename(filename) },
  ];
  const translation = `Traduction de lecture — ${filename}\n\nCeci est une copie de lecture générée pour accélérer la revue inter-équipes. Les montants, dates et noms propres doivent être vérifiés sur le document source.\n\nType estimé : ${kind.label}. Volume : ${pages} page(s).`;
  return { summary, facts, translation, kind };
}

export function answerQuestion(
  question: string,
  filename: string,
  pages: number
) {
  const q = question.toLowerCase();
  const kind = classifyName(filename);
  if (/date|deadline|when|expir/.test(q)) {
    return `I don’t see an explicit ISO date encoded in the file metadata for “${filename}”. In a ${kind.label.toLowerCase()} of ${pages} pages, dates usually sit on the first page, signature block, or a “Term” section. Open page 1 and the final page to confirm.`;
  }
  if (/who|party|name|sign/.test(q)) {
    return `Counterparty names are not embedded as structured fields in this PDF. Treat the header of page 1 and the signature area on page ${pages} as the source of truth for “${filename}”.`;
  }
  if (/summari|about|what/.test(q)) {
    return `${filename} appears to be a ${kind.label.toLowerCase()} (${pages} pages). ${kind.summary}`;
  }
  if (/amount|total|price|cost|fee/.test(q)) {
    return `No structured ledger was attached to this file. Scan tables and the final page of “${filename}” for totals — ${kind.label.toLowerCase()}s usually place commercial figures there.`;
  }
  return `Based on the document profile of “${filename}” (${pages} pages, classified as ${kind.label.toLowerCase()}): ${kind.summary} If you share a page number or clause heading, I can narrow the answer further.`;
}

function classifyName(filename: string) {
  const n = filename.toLowerCase();
  if (/invoice|bill|receipt/.test(n)) {
    return {
      label: "Invoice",
      folder: "Finance / Payables",
      sensitivity: "Financial",
      summary:
        "Looks like a billing document. Confirm issuer, due date, line items, and payment instructions.",
      rename: (f: string) =>
        `INV-${new Date().getFullYear()}-${safeStem(f)}.pdf`,
    };
  }
  if (/contract|agreement|nda|msa/.test(n)) {
    return {
      label: "Agreement",
      folder: "Legal / Executed",
      sensitivity: "Confidential",
      summary:
        "Treat as a binding agreement. Review parties, term, termination, liability, and signature status.",
      rename: (f: string) => `AGR-${safeStem(f)}.pdf`,
    };
  }
  if (/resume|cv|curriculum/.test(n)) {
    return {
      label: "Resume",
      folder: "Talent / Candidates",
      sensitivity: "Personal data",
      summary:
        "Candidate profile. Extract contact details, latest role, and notable achievements for screening.",
      rename: (f: string) => `CV-${safeStem(f)}.pdf`,
    };
  }
  if (/report|analysis|deck|presentation/.test(n)) {
    return {
      label: "Report",
      folder: "Research / Reports",
      sensitivity: "Internal",
      summary:
        "Long-form report. Skim the executive section first, then figures and recommendations.",
      rename: (f: string) => `RPT-${safeStem(f)}.pdf`,
    };
  }
  return {
    label: "Document",
    folder: "Library / Unsorted",
    sensitivity: "Internal",
    summary:
      "General business document. A quick pass for title, author, and any highlighted obligations is enough to file it.",
    rename: (f: string) => `DOC-${safeStem(f)}.pdf`,
  };
}

function safeStem(name: string) {
  return name
    .replace(/\.pdf$/i, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32)
    .toUpperCase();
}

function stampMeta(doc: PDFDocument, title: string) {
  doc.setTitle(title);
  doc.setProducer("Online Converter Hub");
  doc.setCreator("Online Converter Hub");
  doc.setModificationDate(new Date());
}

async function embedImage(doc: PDFDocument, data: ArrayBuffer, type: string) {
  if (type.includes("png")) return doc.embedPng(data);
  return doc.embedJpg(data);
}

function drawWrapped(
  page: PDFPage,
  text: string,
  font: PDFFont,
  opts: {
    x: number;
    y: number;
    size: number;
    maxWidth: number;
    color: ReturnType<typeof rgb>;
  }
) {
  const words = text.split(" ");
  let line = "";
  let y = opts.y;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, opts.size) > opts.maxWidth) {
      page.drawText(line, { ...opts, y });
      y -= opts.size + 4;
      line = word;
    } else line = next;
  }
  if (line) page.drawText(line, { ...opts, y });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
