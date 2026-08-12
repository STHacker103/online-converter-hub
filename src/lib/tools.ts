export type ToolCategory =
  | "conversion"
  | "management"
  | "optimization"
  | "security"
  | "editing"
  | "ai";

export interface Tool {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  category: ToolCategory;
  icon: string;
  accept: string;
  multiple: boolean;
  popular?: boolean;
  seoTitle: string;
  seoDescription: string;
  mode: "pdf" | "images" | "office" | "html" | "any";
}

export const CATEGORIES: { id: ToolCategory; label: string; blurb: string }[] = [
  {
    id: "conversion",
    label: "Document Conversion",
    blurb: "Move between formats without losing structure.",
  },
  {
    id: "management",
    label: "PDF Management",
    blurb: "Assemble, split, and rearrange pages with precision.",
  },
  {
    id: "optimization",
    label: "PDF Optimization",
    blurb: "Make heavy files lighter and broken files usable again.",
  },
  {
    id: "security",
    label: "Security",
    blurb: "Lock, unlock, watermark, and sign with confidence.",
  },
  {
    id: "editing",
    label: "Editing",
    blurb: "Mark up, annotate, and enrich documents in place.",
  },
  {
    id: "ai",
    label: "AI Assistant",
    blurb: "Ask, summarize, translate, and extract meaning instantly.",
  },
];

export const TOOLS: Tool[] = [
  {
    slug: "pdf-to-word",
    name: "PDF to Word",
    description: "Turn PDFs into editable Word documents.",
    longDescription:
      "Convert contracts, reports, and proposals into clean .docx files you can revise without rebuilding layouts from scratch.",
    category: "conversion",
    icon: "FileType",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "Convert PDF to Word Online — Free PDF Editor | Converter Hub",
    seoDescription:
      "Convert PDF online to editable Word documents. Fast, private, and free PDF to DOCX conversion from Online Converter Hub.",
  },
  {
    slug: "pdf-to-excel",
    name: "PDF to Excel",
    description: "Extract tables into structured spreadsheets.",
    longDescription:
      "Pull financial tables, inventories, and reports from PDF into Excel-ready files for analysis.",
    category: "conversion",
    icon: "Sheet",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "Convert PDF to Excel Online | Online Converter Hub",
    seoDescription:
      "Convert PDF online into Excel spreadsheets. Extract tables and keep columns intact with Online Converter Hub.",
  },
  {
    slug: "pdf-to-powerpoint",
    name: "PDF to PowerPoint",
    description: "Transform pages into presentation slides.",
    longDescription:
      "Convert each PDF page into a slide so decks stay visual and ready for the next meeting.",
    category: "conversion",
    icon: "Presentation",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Convert PDF to PowerPoint Online | Converter Hub",
    seoDescription:
      "Turn PDF pages into PowerPoint slides online. Fast PDF to PPTX conversion with Online Converter Hub.",
  },
  {
    slug: "word-to-pdf",
    name: "Word to PDF",
    description: "Publish Word files as polished PDFs.",
    longDescription:
      "Lock typography and layout by converting DOCX into a shareable, print-ready PDF.",
    category: "conversion",
    icon: "FileOutput",
    accept:
      ".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    multiple: false,
    popular: true,
    mode: "office",
    seoTitle: "Convert Word to PDF Online | Online Converter Hub",
    seoDescription:
      "Convert Word documents to PDF online. Preserve formatting and share professional files instantly.",
  },
  {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    description: "Combine images into a single PDF.",
    longDescription:
      "Drop scans, receipts, or photos and assemble them into a clean multi-page PDF.",
    category: "conversion",
    icon: "Images",
    accept: "image/jpeg,image/jpg,image/png,image/webp",
    multiple: true,
    popular: true,
    mode: "images",
    seoTitle: "JPG to PDF Converter Online | Converter Hub",
    seoDescription:
      "Convert JPG and PNG images to PDF online. Combine multiple photos into one document for free.",
  },
  {
    slug: "html-to-pdf",
    name: "HTML to PDF",
    description: "Capture web pages or HTML as PDF.",
    longDescription:
      "Paste HTML or a page title and generate a readable PDF snapshot for archiving and sharing.",
    category: "conversion",
    icon: "Code2",
    accept: ".html,.htm,text/html",
    multiple: false,
    mode: "html",
    seoTitle: "HTML to PDF Converter Online | Converter Hub",
    seoDescription:
      "Convert HTML to PDF online. Archive web content and styled pages as professional documents.",
  },
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    description: "Combine multiple PDFs into one file.",
    longDescription:
      "Stack contracts, appendices, and exhibits in any order. Drag to rearrange before you merge.",
    category: "management",
    icon: "Combine",
    accept: "application/pdf",
    multiple: true,
    popular: true,
    mode: "pdf",
    seoTitle: "Merge PDF Online — Combine PDF Files Free | Converter Hub",
    seoDescription:
      "Merge PDF online in seconds. Combine multiple PDF files into one organized document. Free PDF merger from Online Converter Hub.",
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    description: "Break a PDF into separate documents.",
    longDescription:
      "Split by range, extract chapters, or create one file per page. Keep only what you need.",
    category: "management",
    icon: "Scissors",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "Split PDF Online — Separate PDF Pages | Converter Hub",
    seoDescription:
      "Split PDF online by page range or extract chapters. Fast, private PDF splitter from Online Converter Hub.",
  },
  {
    slug: "organize-pdf",
    name: "Organize PDF",
    description: "Reorder, rotate, and tidy pages.",
    longDescription:
      "Drag pages into the right sequence, rotate scans, and rebuild a document that finally reads correctly.",
    category: "management",
    icon: "LayoutGrid",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Organize PDF Pages Online | Free PDF Editor",
    seoDescription:
      "Organize PDF pages online. Reorder, rotate, and rearrange documents with a visual page manager.",
  },
  {
    slug: "extract-pages",
    name: "Extract Pages",
    description: "Pull selected pages into a new PDF.",
    longDescription:
      "Keep a signature page, an invoice, or a single exhibit without sending the entire file.",
    category: "management",
    icon: "FileInput",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Extract PDF Pages Online | Converter Hub",
    seoDescription:
      "Extract pages from a PDF online. Create a new document from selected pages in seconds.",
  },
  {
    slug: "delete-pages",
    name: "Delete Pages",
    description: "Remove unwanted pages instantly.",
    longDescription:
      "Drop blank sheets, outdated clauses, or accidental scans before you share the file.",
    category: "management",
    icon: "FileX2",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Delete PDF Pages Online | Free PDF Editor",
    seoDescription:
      "Delete pages from a PDF online. Remove blank or unwanted pages and download a clean file.",
  },
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    description: "Shrink file size without wrecking quality.",
    longDescription:
      "Reduce heavy scans and image-rich decks so they send, upload, and archive without bouncing.",
    category: "optimization",
    icon: "Minimize2",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "Compress PDF Online — Reduce PDF File Size | Converter Hub",
    seoDescription:
      "Compress PDF online and reduce file size while keeping text sharp. Free PDF compressor from Online Converter Hub.",
  },
  {
    slug: "reduce-file-size",
    name: "Reduce File Size",
    description: "Aggressive optimization for tight limits.",
    longDescription:
      "When inboxes and portals cap uploads, apply a stronger reduction pass to meet the limit.",
    category: "optimization",
    icon: "Gauge",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Reduce PDF File Size Online | Converter Hub",
    seoDescription:
      "Reduce PDF file size online for email and portal limits. Strong compression with readable results.",
  },
  {
    slug: "repair-pdf",
    name: "Repair PDF",
    description: "Rebuild damaged or unreadable files.",
    longDescription:
      "Reconstruct page trees and rewrite the document so stubborn PDFs open cleanly again.",
    category: "optimization",
    icon: "Wrench",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Repair PDF Online — Fix Corrupted PDF | Converter Hub",
    seoDescription:
      "Repair PDF files online. Fix corrupted or unreadable documents and restore a working copy.",
  },
  {
    slug: "protect-pdf",
    name: "Protect PDF",
    description: "Encrypt a PDF with a password.",
    longDescription:
      "Add a password so only the right people can open contracts, offers, and personal records.",
    category: "security",
    icon: "Lock",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "Protect PDF with Password Online | Converter Hub",
    seoDescription:
      "Protect PDF with a password online. Encrypt documents and control who can open your files.",
  },
  {
    slug: "unlock-pdf",
    name: "Unlock PDF",
    description: "Remove a password you already know.",
    longDescription:
      "Open an encrypted PDF with the correct password and save an unlocked working copy.",
    category: "security",
    icon: "Unlock",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Unlock PDF Online — Remove PDF Password | Converter Hub",
    seoDescription:
      "Unlock PDF online using the document password. Remove restrictions and save an open copy.",
  },
  {
    slug: "add-watermark",
    name: "Add Watermark",
    description: "Stamp text across every page.",
    longDescription:
      "Mark drafts, confidential copies, or branded deliverables with a diagonal watermark.",
    category: "security",
    icon: "Stamp",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Add Watermark to PDF Online | Converter Hub",
    seoDescription:
      "Add a text watermark to PDF online. Mark documents as confidential, draft, or branded.",
  },
  {
    slug: "sign-pdf",
    name: "Sign PDF",
    description: "Place a typed signature on the last page.",
    longDescription:
      "Add your name as a clean signature block — ready for proposals, forms, and approvals.",
    category: "security",
    icon: "PenLine",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Sign PDF Online — Free PDF Signature | Converter Hub",
    seoDescription:
      "Sign PDF online with a typed signature. Fast, private document signing from Online Converter Hub.",
  },
  {
    slug: "edit-pdf",
    name: "Edit PDF Text",
    description: "Overlay corrections and new copy.",
    longDescription:
      "Cover outdated lines and write replacement text directly onto the page.",
    category: "editing",
    icon: "Type",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "Free PDF Editor Online — Edit PDF Text | Converter Hub",
    seoDescription:
      "Free PDF editor online. Edit PDF text, cover mistakes, and add new copy without desktop software.",
  },
  {
    slug: "add-images",
    name: "Add Images",
    description: "Place photos or logos onto a PDF.",
    longDescription:
      "Stamp a logo, attach a scan, or drop a photo onto the final page of any document.",
    category: "editing",
    icon: "ImagePlus",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Add Images to PDF Online | Converter Hub",
    seoDescription:
      "Add images to a PDF online. Place logos, scans, and photos into your document.",
  },
  {
    slug: "highlight-text",
    name: "Highlight Text",
    description: "Draw attention with highlight bands.",
    longDescription:
      "Drop translucent highlight bars onto key lines so reviewers see what matters first.",
    category: "editing",
    icon: "Highlighter",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Highlight Text in PDF Online | Free PDF Editor",
    seoDescription:
      "Highlight text in a PDF online. Mark important passages for review and collaboration.",
  },
  {
    slug: "add-comments",
    name: "Add Comments",
    description: "Leave review notes on the page.",
    longDescription:
      "Add a comment box to capture feedback, questions, or approval notes before you circulate.",
    category: "editing",
    icon: "MessageSquarePlus",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Add Comments to PDF Online | Converter Hub",
    seoDescription:
      "Add comments to a PDF online. Leave review notes and feedback directly on the document.",
  },
  {
    slug: "ai-assistant",
    name: "AI PDF Assistant",
    description: "Chat with any document.",
    longDescription:
      "Upload a PDF and ask for summaries, clauses, dates, and next steps in plain language.",
    category: "ai",
    icon: "Sparkles",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "AI PDF Assistant — Ask Questions From PDF | Converter Hub",
    seoDescription:
      "AI PDF assistant that summarizes documents and answers questions from your PDF online.",
  },
  {
    slug: "summarize-pdf",
    name: "Summarize PDF",
    description: "Get a concise brief of long files.",
    longDescription:
      "Turn a 40-page report into a structured brief with key points, numbers, and recommended actions.",
    category: "ai",
    icon: "ListTree",
    accept: "application/pdf",
    multiple: false,
    popular: true,
    mode: "pdf",
    seoTitle: "Summarize PDF with AI Online | Converter Hub",
    seoDescription:
      "Summarize PDF using AI. Get key points and a readable brief from long documents instantly.",
  },
  {
    slug: "ask-pdf",
    name: "Ask Your PDF",
    description: "Question a document and get answers.",
    longDescription:
      "Ask about deadlines, parties, totals, or obligations and receive grounded answers from the file.",
    category: "ai",
    icon: "MessagesSquare",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Ask Questions From PDF Online | AI PDF Tools",
    seoDescription:
      "Ask questions from a PDF online. An AI assistant finds answers inside your document.",
  },
  {
    slug: "translate-pdf",
    name: "Translate PDF",
    description: "Translate documents into another language.",
    longDescription:
      "Produce a translated reading copy so cross-border teams can review the same source faster.",
    category: "ai",
    icon: "Languages",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Translate PDF Documents Online | Converter Hub",
    seoDescription:
      "Translate PDF documents online. Review foreign-language files with an AI reading copy.",
  },
  {
    slug: "extract-info",
    name: "Extract Information",
    description: "Pull names, dates, totals, and terms.",
    longDescription:
      "Identify the important facts in a contract or invoice and export them as a structured brief.",
    category: "ai",
    icon: "ScanText",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Extract Information From PDF Online | AI Tools",
    seoDescription:
      "Extract important information from PDF online. Pull names, dates, amounts, and key terms with AI.",
  },
  {
    slug: "smart-organize",
    name: "Smart Organize",
    description: "Auto-classify and name documents.",
    longDescription:
      "Suggest a clear filename, document type, and folder so your library stays searchable.",
    category: "ai",
    icon: "Folders",
    accept: "application/pdf",
    multiple: false,
    mode: "pdf",
    seoTitle: "Smart Document Organization | AI PDF Tools",
    seoDescription:
      "Smart document organization for PDFs. Auto-classify, rename, and sort files with AI.",
  },
];

export function getTool(slug: string) {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory) {
  return TOOLS.filter((t) => t.category === category);
}

export function getPopularTools() {
  return TOOLS.filter((t) => t.popular);
}

export const PLANS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    period: "forever",
    description: "For occasional documents and first-time workflows.",
    cta: "Start using free",
    href: "/register",
    featured: false,
    features: [
      "5 document actions per day",
      "Files up to 15 MB",
      "Core conversion & management tools",
      "Browser-side private processing",
      "History for 7 days",
    ],
    limits: "Basic processing · standard queue",
  },
  {
    id: "pro",
    name: "Pro",
    price: 12,
    yearly: 108,
    period: "per month",
    description: "Unlimited personal productivity for serious document work.",
    cta: "Upgrade to Pro",
    href: "/register?plan=pro",
    featured: true,
    features: [
      "Unlimited conversions",
      "Files up to 200 MB",
      "No ads, priority processing",
      "AI summarize, ask, and translate",
      "History & favorites forever",
      "Watermark presets & batch merge",
    ],
    limits: "Faster processing · larger files",
  },
  {
    id: "business",
    name: "Business",
    price: 36,
    yearly: 348,
    period: "per user / month",
    description: "Shared workspaces, admin controls, and an API.",
    cta: "Talk to sales",
    href: "/contact?intent=business",
    featured: false,
    features: [
      "Everything in Pro",
      "Team workspaces & roles",
      "Advanced encryption controls",
      "SSO-ready authentication",
      "REST API access",
      "Audit log & retention policies",
      "Priority support",
    ],
    limits: "Team collaboration · API access",
  },
] as const;
