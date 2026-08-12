export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  tag: string;
  content: string[];
}

export const POSTS: Post[] = [
  {
    slug: "private-by-design-pdf-workflows",
    title: "Why the best PDF workflow never uploads your contract",
    excerpt:
      "A calmer way to merge, compress, and protect documents — processed on the device, not on a mystery server farm.",
    date: "2026-06-12",
    read: "6 min",
    tag: "Product",
    content: [
      "Most online PDF tools ask for a leap of faith: hand over the file, wait, download something back. That model is convenient until the file is an offer letter, a medical record, or a term sheet.",
      "Online Converter Hub was designed around a different default. Core management tools — merge, split, organize, protect, watermark, compress — run in the browser with pdf-grade fidelity. The document does not need to travel for the work to happen.",
      "When a format conversion does require a render farm, files are encrypted in transit, processed in ephemeral workers, and deleted automatically. No document archive. No training corpus. No surprise retention.",
      "Privacy is not a banner at the bottom of a pricing page. It is the product architecture. If you work with documents that matter, that distinction is the entire category.",
    ],
  },
  {
    slug: "compress-pdf-without-ruining-type",
    title: "How to compress a PDF without turning type into mush",
    excerpt:
      "File-size limits are real. Blurry contracts should not be. A practical guide to reducing weight while keeping text sharp.",
    date: "2026-05-28",
    read: "5 min",
    tag: "Guides",
    content: [
      "Inbox caps and government portals still speak the language of megabytes. A photographed contract can balloon past 20 MB before anyone notices the type is already soft.",
      "Effective compression is not a single slider. It is a sequence: rewrite the page tree, drop unused objects, resample only the images that actually need it, and leave vector text untouched.",
      "Use Compress PDF for everyday sharing. Switch to Reduce File Size when a portal enforces a hard ceiling. If a scan is the problem, convert photos to PDF first so each image is placed on a consistent page box — that alone often halves the payload.",
      "The test is simple. Zoom to 125% on a paragraph and a signature. If both still read as intent, the file is light enough.",
    ],
  },
  {
    slug: "merge-pdf-online-for-closings",
    title: "A closing binder in twelve minutes: merge PDF online, properly",
    excerpt:
      "Exhibit stacks fail when page order is a guess. Visual merge is how professional packets get built.",
    date: "2026-04-19",
    read: "7 min",
    tag: "Workflows",
    content: [
      "A closing binder is a narrative. Title page, agreement, schedules, consents, wire instructions. If page 41 is a blank scan and the signature lands in the appendix, the packet is wrong — even if every source file was right.",
      "Merge PDF online should feel like laying paper on a desk. Drop files, drag to order, preview page counts, then bind once. Extract a single exhibit later without dismantling the whole set.",
      "Teams that close often save the sequence as a habit: name files 01, 02, 03 before upload, merge, watermark “Executed Copy”, then protect with a password for the outside counsel send.",
      "The tool is not the craft. The craft is order. The tool should simply refuse to get in the way.",
    ],
  },
  {
    slug: "free-pdf-editor-that-respects-layout",
    title: "What a free PDF editor should (and should not) promise",
    excerpt:
      "Editing a PDF is not the same as opening a Word file. Honest tools say so — and still get the work done.",
    date: "2026-03-07",
    read: "5 min",
    tag: "Craft",
    content: [
      "A PDF is a finished drawing of a document. Letters are placed, not reflowed. That is why “edit like Word” is usually a marketing sentence, not an engineering one.",
      "A serious free PDF editor is honest about the job: cover a wrong line, overlay a correction, highlight a clause, place a logo, drop a comment for review. For deep rewrites, convert to Word, edit there, and publish back to PDF.",
      "Converter Hub separates those jobs on purpose. Edit PDF Text is for surgical fixes. PDF to Word is for real revision. Sign, watermark, and protect sit in security because they change the trust model of the file.",
      "Choose tools that describe the medium correctly. Your documents will look like someone cared.",
    ],
  },
  {
    slug: "ai-that-reads-the-pdf-you-actually-have",
    title: "Ask questions from a PDF without surrendering the file",
    excerpt:
      "Summaries, translations, and clause-finding are useful. They are more useful when the assistant can see the document — and nothing else.",
    date: "2026-02-14",
    read: "6 min",
    tag: "AI",
    content: [
      "The promise of an AI PDF assistant is simple: stop rereading the same 40 pages to find a date. The risk is equally simple: the model vendor now has your 40 pages.",
      "We treat AI as a reading layer on top of a private workspace. The assistant classifies the document, drafts a brief, answers pointed questions, and suggests a filename and folder. It does not keep a copy to fine-tune anything.",
      "Use Summarize for first contact with a long report. Use Ask Your PDF when you already know the question. Use Extract Information when you need a structured list of parties, amounts, and terms. Translate when the file arrived in the wrong language for the reviewer in the room.",
      "AI should shorten the distance between a document and a decision. It should not become a second place your documents live.",
    ],
  },
  {
    slug: "online-pdf-tools-for-teams",
    title: "Online PDF tools that feel like software, not a download farm",
    excerpt:
      "The difference between a utility site and a $100k product is memory, taste, and trust. Teams notice.",
    date: "2026-01-22",
    read: "4 min",
    tag: "Studio",
    content: [
      "Most PDF sites are a grid of icons and an upload brick. They work. They also feel disposable — because they are designed as destinations for a single action, not as a place a team returns to.",
      "A product remembers your recent files, your plan, your preferred watermark, and the fact that legal should never see ads beside a contract. It has a dashboard, a history, and an API when the workflow outgrows the browser.",
      "Online Converter Hub is built as that product. The marketing site is the handshake. The workspace is the company.",
      "If your team still emails “final_v7_really-final.pdf”, you do not need more folders. You need a calmer system of record for documents in motion.",
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
