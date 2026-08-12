import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a workspace",
  description:
    "Start using Online Converter Hub free. Convert PDF online, compress PDF, and merge PDF with a private workspace.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
