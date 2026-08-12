export const SITE = {
  name: "Online Converter Hub",
  shortName: "Converter Hub",
  url: "https://onlineconverterhub.com",
  tagline: "Everything you need to work with PDFs, in one simple platform.",
  description:
    "Convert PDF online, compress PDF, merge PDF, and edit documents with a private, premium workspace. Free PDF editor and online PDF tools from Online Converter Hub.",
  keywords: [
    "Online PDF Tools",
    "Convert PDF Online",
    "Compress PDF",
    "Merge PDF Online",
    "Free PDF Editor",
    "PDF to Word",
    "Unlock PDF",
    "Protect PDF",
  ],
};

export function abs(path = "/") {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
