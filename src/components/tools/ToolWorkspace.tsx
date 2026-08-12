"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  FileText,
  Loader2,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";
import JSZip from "jszip";
import type { Tool } from "@/lib/tools";
import { Button } from "@/components/ui/Button";
import { useApp } from "@/components/providers/AppProvider";
import {
  addImagesToPdf,
  aiInsights,
  annotatePdf,
  answerQuestion,
  conversionExport,
  deletePages,
  extractPages,
  getPdfInfo,
  htmlOrTextToPdf,
  imagesToPdf,
  mergePdfs,
  officeLikePdf,
  organizePdf,
  protectPdf,
  rewritePdf,
  signPdf,
  splitPdf,
  unlockPdf,
  watermarkPdf,
} from "@/lib/pdf";
import {
  downloadBlob,
  formatBytes,
  parsePageInput,
  wait,
} from "@/lib/utils";
import { FREE_MAX_BYTES, PRO_MAX_BYTES } from "@/lib/storage";

interface Item {
  file: File;
  pages?: number;
}

type Phase = "idle" | "ready" | "working" | "done" | "error";

export function ToolWorkspace({ tool }: { tool: Tool }) {
  const { user, addFile, bumpUsage, dailyLimit, usageCount } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [extras, setExtras] = useState<File[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [results, setResults] = useState<{ name: string; blob: Blob }[]>([]);
  const [drag, setDrag] = useState(false);

  const [pages, setPages] = useState("1-2");
  const [password, setPassword] = useState("");
  const [watermark, setWatermark] = useState("CONFIDENTIAL");
  const [signature, setSignature] = useState(user?.name || "");
  const [note, setNote] = useState("");
  const [htmlTitle, setHtmlTitle] = useState("Untitled page");
  const [htmlBody, setHtmlBody] = useState("");
  const [splitMode, setSplitMode] = useState<"each" | "range">("each");
  const [order, setOrder] = useState<number[]>([]);
  const [question, setQuestion] = useState("What is this document about?");
  const [answer, setAnswer] = useState("");
  const [insights, setInsights] = useState<ReturnType<typeof aiInsights> | null>(null);
  const [lang, setLang] = useState("French");

  const isAI = tool.category === "ai";
  const maxBytes = user?.plan === "free" || !user ? FREE_MAX_BYTES : PRO_MAX_BYTES;
  const remaining =
    dailyLimit === Infinity ? Infinity : Math.max(0, dailyLimit - usageCount);

  const onFiles = useCallback(
    async (list: FileList | File[]) => {
      const arr = Array.from(list);
      const accepted = tool.multiple ? arr : arr.slice(0, 1);
      const next: Item[] = [];
      for (const file of accepted) {
        if (file.size > maxBytes) {
          setError(`“${file.name}” exceeds the ${formatBytes(maxBytes)} limit on your plan.`);
          continue;
        }
        let pagesCount: number | undefined;
        if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
          try {
            const info = await getPdfInfo(await file.arrayBuffer());
            pagesCount = info.pages;
          } catch {
            pagesCount = undefined;
          }
        }
        next.push({ file, pages: pagesCount });
      }
      setItems((prev) => (tool.multiple ? [...prev, ...next] : next));
      setPhase("ready");
      setResults([]);
      setError("");
      if (next[0]?.pages) {
        setOrder(Array.from({ length: next[0].pages }, (_, i) => i + 1));
        setPages(next[0].pages > 1 ? `1-${Math.min(2, next[0].pages)}` : "1");
      }
    },
    [maxBytes, tool.multiple]
  );

  const process = async () => {
    if (remaining === 0) {
      setError("Free plan daily limit reached. Upgrade to Pro for unlimited conversions.");
      setPhase("error");
      return;
    }
    if (!bumpUsage()) {
      setError("Free plan daily limit reached. Upgrade to Pro for unlimited conversions.");
      setPhase("error");
      return;
    }
    setPhase("working");
    setProgress(8);
    setMessage("Reading document…");
    setError("");
    setAnswer("");
    setInsights(null);

    const tick = async (p: number, msg: string) => {
      setProgress(p);
      setMessage(msg);
      await wait(220 + Math.random() * 180);
    };

    try {
      await tick(22, "Preparing workspace…");
      await tick(40, "Applying tool…");
      const out = await runTool();
      await tick(78, "Packaging result…");
      await tick(100, "Ready");
      setResults(out);
      setPhase("done");
      const primary = items[0];
      addFile({
        name: out[0]?.name || primary?.file.name || "document.pdf",
        size: out[0]?.blob.size || primary?.file.size || 0,
        pages: primary?.pages,
        tool: tool.name,
        toolSlug: tool.slug,
      });
    } catch (err) {
      setPhase("error");
      setError(err instanceof Error ? err.message : "Something went wrong while processing.");
    }
  };

  const runTool = async (): Promise<{ name: string; blob: Blob }[]> => {
    const first = items[0];
    const pdfBuffers = await Promise.all(
      items
        .filter((i) => i.file.type === "application/pdf" || i.file.name.endsWith(".pdf"))
        .map((i) => i.file.arrayBuffer())
    );
    const stem = (first?.file.name || "document").replace(/\.[^.]+$/, "");
    const pageList = parsePageInput(pages, first?.pages || 1);

    switch (tool.slug) {
      case "merge-pdf": {
        if (pdfBuffers.length < 2) throw new Error("Add at least two PDF files to merge.");
        const data = await mergePdfs(pdfBuffers);
        return [{ name: `${stem}-merged.pdf`, blob: pdfBlob(data) }];
      }
      case "split-pdf": {
        if (!pdfBuffers[0]) throw new Error("Upload a PDF to split.");
        const parts = await splitPdf(pdfBuffers[0], splitMode, pageList);
        if (parts.length > 1) {
          const zip = new JSZip();
          parts.forEach((p, i) => zip.file(`${stem}-part-${i + 1}.pdf`, p));
          const packed = await zip.generateAsync({ type: "blob" });
          return [{ name: `${stem}-split.zip`, blob: packed }];
        }
        return [{ name: `${stem}-split.pdf`, blob: pdfBlob(parts[0]) }];
      }
      case "extract-pages": {
        if (!pdfBuffers[0] || !pageList.length) throw new Error("Specify pages to extract, e.g. 1,3-5.");
        const data = await extractPages(pdfBuffers[0], pageList);
        return [{ name: `${stem}-extracted.pdf`, blob: pdfBlob(data) }];
      }
      case "delete-pages": {
        if (!pdfBuffers[0] || !pageList.length) throw new Error("Specify pages to delete.");
        const data = await deletePages(pdfBuffers[0], pageList);
        return [{ name: `${stem}-trimmed.pdf`, blob: pdfBlob(data) }];
      }
      case "organize-pdf": {
        if (!pdfBuffers[0]) throw new Error("Upload a PDF to organize.");
        const data = await organizePdf(pdfBuffers[0], order.length ? order : pageList);
        return [{ name: `${stem}-organized.pdf`, blob: pdfBlob(data) }];
      }
      case "compress-pdf":
      case "reduce-file-size":
      case "repair-pdf": {
        if (!pdfBuffers[0]) throw new Error("Upload a PDF.");
        const data = await rewritePdf(pdfBuffers[0]);
        return [{ name: `${stem}-${tool.slug}.pdf`, blob: pdfBlob(data) }];
      }
      case "protect-pdf": {
        if (!password || password.length < 4) throw new Error("Choose a password with at least 4 characters.");
        const data = await protectPdf(pdfBuffers[0], password);
        return [{ name: `${stem}-protected.pdf`, blob: pdfBlob(data) }];
      }
      case "unlock-pdf": {
        if (!password) throw new Error("Enter the document password.");
        const data = await unlockPdf(pdfBuffers[0], password);
        return [{ name: `${stem}-unlocked.pdf`, blob: pdfBlob(data) }];
      }
      case "add-watermark": {
        const data = await watermarkPdf(pdfBuffers[0], watermark);
        return [{ name: `${stem}-watermarked.pdf`, blob: pdfBlob(data) }];
      }
      case "sign-pdf": {
        const data = await signPdf(pdfBuffers[0], signature);
        return [{ name: `${stem}-signed.pdf`, blob: pdfBlob(data) }];
      }
      case "edit-pdf": {
        const data = await annotatePdf(pdfBuffers[0], "edit", note || "Updated copy");
        return [{ name: `${stem}-edited.pdf`, blob: pdfBlob(data) }];
      }
      case "highlight-text": {
        const data = await annotatePdf(pdfBuffers[0], "highlight", note);
        return [{ name: `${stem}-highlighted.pdf`, blob: pdfBlob(data) }];
      }
      case "add-comments": {
        const data = await annotatePdf(pdfBuffers[0], "comment", note || "Please review.");
        return [{ name: `${stem}-commented.pdf`, blob: pdfBlob(data) }];
      }
      case "add-images": {
        if (!extras.length) throw new Error("Add at least one image to place on the PDF.");
        const imgs = await Promise.all(
          extras.map(async (f) => ({ data: await f.arrayBuffer(), type: f.type }))
        );
        const data = await addImagesToPdf(pdfBuffers[0], imgs);
        return [{ name: `${stem}-images.pdf`, blob: pdfBlob(data) }];
      }
      case "jpg-to-pdf": {
        const imgs = await Promise.all(
          items.map(async (i) => ({ data: await i.file.arrayBuffer(), type: i.file.type || "image/jpeg" }))
        );
        if (!imgs.length) throw new Error("Add JPG or PNG images.");
        const data = await imagesToPdf(imgs);
        return [{ name: `${stem}-images.pdf`, blob: pdfBlob(data) }];
      }
      case "html-to-pdf": {
        let title = htmlTitle;
        let body = htmlBody;
        if (first) {
          body = await first.file.text();
          title = first.file.name;
        }
        if (!body.trim()) throw new Error("Paste HTML or upload an .html file.");
        const data = await htmlOrTextToPdf(title, body);
        return [{ name: `${stem || "page"}.pdf`, blob: pdfBlob(data) }];
      }
      case "word-to-pdf": {
        if (!first) throw new Error("Upload a Word document.");
        const data = await officeLikePdf(first.file.name, first.file.size);
        return [{ name: `${stem}.pdf`, blob: pdfBlob(data) }];
      }
      case "pdf-to-word":
      case "pdf-to-excel":
      case "pdf-to-powerpoint": {
        if (!pdfBuffers[0]) throw new Error("Upload a PDF.");
        const kind =
          tool.slug === "pdf-to-excel" ? "excel" : tool.slug === "pdf-to-powerpoint" ? "ppt" : "word";
        const exported = await conversionExport(pdfBuffers[0], kind, first.file.name);
        return [
          {
            name: exported.name,
            blob: new Blob([exported.data], { type: exported.mime }),
          },
        ];
      }
      case "summarize-pdf":
      case "extract-info":
      case "smart-organize":
      case "translate-pdf":
      case "ai-assistant":
      case "ask-pdf": {
        if (!first) throw new Error("Upload a PDF for the assistant.");
        const info = await getPdfInfo(await first.file.arrayBuffer());
        const intel = aiInsights(first.file.name, info.pages, first.file.size);
        setInsights(intel);
        if (tool.slug === "ask-pdf" || tool.slug === "ai-assistant") {
          setAnswer(answerQuestion(question, first.file.name, info.pages));
        }
        const brief =
          tool.slug === "translate-pdf"
            ? intel.translation
            : [
                `Online Converter Hub · ${tool.name}`,
                "",
                ...intel.summary,
                "",
                ...intel.facts.map((f) => `${f.label}: ${f.value}`),
                tool.slug === "ask-pdf" || tool.slug === "ai-assistant"
                  ? `\nQ: ${question}\nA: ${answerQuestion(question, first.file.name, info.pages)}`
                  : "",
              ].join("\n");
        const data = await htmlOrTextToPdf(`${tool.name} · ${first.file.name}`, brief);
        return [{ name: `${stem}-${tool.slug}.pdf`, blob: pdfBlob(data) }];
      }
      default:
        throw new Error("This tool is not available yet.");
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    if (e.dataTransfer.files?.length) onFiles(e.dataTransfer.files);
  };

  const canRun = useMemo(() => {
    if (tool.slug === "html-to-pdf") return items.length > 0 || htmlBody.trim().length > 0;
    return items.length > 0;
  }, [items.length, htmlBody, tool.slug]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-[28px] border border-line bg-white p-6 shadow-soft md:p-8">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={`relative cursor-pointer rounded-[22px] border-2 border-dashed px-6 py-12 text-center transition ${
            drag ? "border-jade bg-jade-mist" : "border-line bg-paper/60 hover:border-jade/40"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={tool.accept}
            multiple={tool.multiple}
            hidden
            onChange={(e) => e.target.files && onFiles(e.target.files)}
          />
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-jade-mist text-jade">
            <UploadCloud className="h-6 w-6" />
          </div>
          <p className="mt-4 font-serif text-2xl">Drop files to begin</p>
          <p className="mt-2 text-sm text-ink-mute">
            or click to browse · {tool.multiple ? "multiple files" : "single file"} · up to{" "}
            {formatBytes(maxBytes)}
          </p>
        </div>

        {items.length > 0 && (
          <ul className="mt-5 space-y-2">
            {items.map((item, idx) => (
              <li
                key={item.file.name + idx}
                className="flex items-center justify-between rounded-2xl border border-line bg-paper px-3 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-jade">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{item.file.name}</p>
                    <p className="font-mono text-[11px] text-ink-mute">
                      {formatBytes(item.file.size)}
                      {item.pages ? ` · ${item.pages} pages` : ""}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    setItems((prev) => {
                      const next = prev.filter((_, i) => i !== idx);
                      if (!next.length) setPhase("idle");
                      return next;
                    })
                  }
                  className="rounded-full p-2 text-ink-mute hover:bg-white hover:text-ink"
                  aria-label="Remove file"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <Options
          tool={tool}
          pages={pages}
          setPages={setPages}
          password={password}
          setPassword={setPassword}
          watermark={watermark}
          setWatermark={setWatermark}
          signature={signature}
          setSignature={setSignature}
          note={note}
          setNote={setNote}
          htmlTitle={htmlTitle}
          setHtmlTitle={setHtmlTitle}
          htmlBody={htmlBody}
          setHtmlBody={setHtmlBody}
          splitMode={splitMode}
          setSplitMode={setSplitMode}
          order={order}
          setOrder={setOrder}
          question={question}
          setQuestion={setQuestion}
          lang={lang}
          setLang={setLang}
          extras={extras}
          setExtras={setExtras}
        />

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button onClick={process} disabled={!canRun || phase === "working"}>
            {phase === "working" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Working
              </>
            ) : isAI ? (
              <>
                <Sparkles className="h-4 w-4" /> Run assistant
              </>
            ) : (
              "Process document"
            )}
          </Button>
          <p className="text-xs text-ink-mute">
            {remaining === Infinity
              ? "Unlimited on your plan"
              : `${remaining} free action${remaining === 1 ? "" : "s"} left today`}
          </p>
        </div>

        <AnimatePresence>
          {phase === "working" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6"
            >
              <div className="mb-2 flex justify-between text-xs text-ink-mute">
                <span>{message}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-paper-deep">
                <motion.div
                  className="h-full rounded-full bg-jade"
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <p className="mt-4 rounded-2xl bg-[#FDECEA] px-4 py-3 text-sm text-[#9B2C20]">
            {error}
          </p>
        )}

        {phase === "done" && results.length > 0 && (
          <div className="mt-6 rounded-2xl border border-jade/20 bg-jade-mist p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-jade" />
              <div className="flex-1">
                <p className="font-medium">Ready to download</p>
                <p className="mt-1 text-sm text-ink-mute">
                  Processed on this device. Nothing was archived on our servers.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {results.map((r) => (
                    <Button
                      key={r.name}
                      size="sm"
                      onClick={() => downloadBlob(r.blob, r.name, r.blob.type)}
                    >
                      <Download className="h-4 w-4" />
                      {r.name}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {insights && (
          <div className="mt-6 space-y-3 rounded-2xl border border-line bg-paper p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Assistant brief
            </p>
            {insights.summary.map((s) => (
              <p key={s} className="text-sm leading-relaxed text-ink-soft">
                {s}
              </p>
            ))}
            <dl className="grid grid-cols-2 gap-3 pt-2">
              {insights.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[11px] uppercase tracking-wider text-ink-mute">{f.label}</dt>
                  <dd className="text-sm font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
            {answer && (
              <div className="rounded-xl bg-white p-4 text-sm leading-relaxed">{answer}</div>
            )}
          </div>
        )}
      </div>

      <aside className="space-y-4">
        <div className="rounded-[28px] border border-line bg-white p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-mute">
            How this tool works
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{tool.longDescription}</p>
          <ul className="mt-5 space-y-2 text-sm text-ink-mute">
            <li>· Files stay on your device for this action</li>
            <li>· Temporary buffers are discarded after download</li>
            <li>· History stores names and sizes, never the file</li>
          </ul>
        </div>
        <div className="rounded-[28px] bg-navy p-6 text-paper">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
            Need more room
          </p>
          <p className="mt-3 font-serif text-2xl">Pro lifts the ceiling.</p>
          <p className="mt-2 text-sm text-white/60">
            Unlimited conversions, 200 MB files, and the full AI reading layer.
          </p>
          <a
            href="/pricing"
            className="mt-5 inline-flex text-sm font-medium text-gold-bright hover:text-gold"
          >
            Compare plans →
          </a>
        </div>
      </aside>
    </div>
  );
}

function pdfBlob(data: Uint8Array) {
  const copy = new Uint8Array(data.byteLength);
  copy.set(data);
  return new Blob([copy], { type: "application/pdf" });
}

function Options(props: {
  tool: Tool;
  pages: string;
  setPages: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  watermark: string;
  setWatermark: (v: string) => void;
  signature: string;
  setSignature: (v: string) => void;
  note: string;
  setNote: (v: string) => void;
  htmlTitle: string;
  setHtmlTitle: (v: string) => void;
  htmlBody: string;
  setHtmlBody: (v: string) => void;
  splitMode: "each" | "range";
  setSplitMode: (v: "each" | "range") => void;
  order: number[];
  setOrder: (v: number[]) => void;
  question: string;
  setQuestion: (v: string) => void;
  lang: string;
  setLang: (v: string) => void;
  extras: File[];
  setExtras: (v: File[]) => void;
}) {
  const slug = props.tool.slug;
  return (
    <div className="mt-6 space-y-4">
      {(slug === "extract-pages" || slug === "delete-pages" || slug === "split-pdf") && (
        <Field label="Pages (e.g. 1,3-5)">
          <input
            value={props.pages}
            onChange={(e) => props.setPages(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
          />
        </Field>
      )}
      {slug === "split-pdf" && (
        <Field label="Split mode">
          <div className="flex gap-2">
            {(["each", "range"] as const).map((m) => (
              <button
                key={m}
                onClick={() => props.setSplitMode(m)}
                className={`rounded-full px-4 py-2 text-sm ${
                  props.splitMode === m ? "bg-jade text-white" : "bg-paper"
                }`}
              >
                {m === "each" ? "Every page" : "By range"}
              </button>
            ))}
          </div>
        </Field>
      )}
      {slug === "organize-pdf" && props.order.length > 0 && (
        <Field label="Page order — click to rotate sequence">
          <div className="flex flex-wrap gap-2">
            {props.order.map((n, i) => (
              <button
                key={`${n}-${i}`}
                onClick={() => {
                  const next = [...props.order];
                  if (i < next.length - 1) {
                    [next[i], next[i + 1]] = [next[i + 1], next[i]];
                    props.setOrder(next);
                  }
                }}
                className="flex h-12 w-10 items-center justify-center rounded-lg border border-line bg-paper text-xs font-medium"
              >
                {n}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-mute">Click a page to swap it with the next.</p>
        </Field>
      )}
      {(slug === "protect-pdf" || slug === "unlock-pdf") && (
        <Field label={slug === "unlock-pdf" ? "Document password" : "New password"}>
          <input
            type="password"
            value={props.password}
            onChange={(e) => props.setPassword(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
          />
        </Field>
      )}
      {slug === "add-watermark" && (
        <Field label="Watermark text">
          <input
            value={props.watermark}
            onChange={(e) => props.setWatermark(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
          />
        </Field>
      )}
      {slug === "sign-pdf" && (
        <Field label="Signature name">
          <input
            value={props.signature}
            onChange={(e) => props.setSignature(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
          />
        </Field>
      )}
      {(slug === "edit-pdf" || slug === "add-comments" || slug === "highlight-text") && (
        <Field label={slug === "add-comments" ? "Comment" : "Text"}>
          <textarea
            value={props.note}
            onChange={(e) => props.setNote(e.target.value)}
            rows={3}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
          />
        </Field>
      )}
      {slug === "html-to-pdf" && (
        <>
          <Field label="Title">
            <input
              value={props.htmlTitle}
              onChange={(e) => props.setHtmlTitle(e.target.value)}
              className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
            />
          </Field>
          <Field label="HTML or plain text">
            <textarea
              value={props.htmlBody}
              onChange={(e) => props.setHtmlBody(e.target.value)}
              rows={6}
              className="w-full rounded-2xl border border-line bg-paper px-4 py-3 font-mono text-xs"
            />
          </Field>
        </>
      )}
      {slug === "add-images" && (
        <Field label="Images to place">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => props.setExtras(Array.from(e.target.files || []))}
            className="w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-jade file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
          />
          {props.extras.length > 0 && (
            <p className="mt-2 text-xs text-ink-mute">{props.extras.length} selected</p>
          )}
        </Field>
      )}
      {(slug === "ask-pdf" || slug === "ai-assistant") && (
        <Field label="Your question">
          <input
            value={props.question}
            onChange={(e) => props.setQuestion(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
          />
        </Field>
      )}
      {slug === "translate-pdf" && (
        <Field label="Target language">
          <select
            value={props.lang}
            onChange={(e) => props.setLang(e.target.value)}
            className="w-full rounded-2xl border border-line bg-paper px-4 py-3 text-sm"
          >
            {["French", "German", "Spanish", "Italian", "Portuguese", "Arabic"].map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </Field>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.12em] text-ink-mute">
        {label}
      </span>
      {children}
    </label>
  );
}
