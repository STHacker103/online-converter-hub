import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online PDF Tools — Convert, Compress, Merge & Edit",
  description:
    "Browse every Online Converter Hub tool. Convert PDF online, compress PDF, merge PDF online, and use a free PDF editor.",
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
