import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to the Online Converter Hub studio about Business plans, API access, or support.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
