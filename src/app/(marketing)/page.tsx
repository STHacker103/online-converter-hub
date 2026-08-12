import { Hero } from "@/components/home/Hero";
import { LogoBar } from "@/components/home/LogoBar";
import { ToolsPreview } from "@/components/home/ToolsPreview";
import { Features } from "@/components/home/Features";
import { HowItWorks } from "@/components/home/HowItWorks";
import { AISection } from "@/components/home/AISection";
import { PricingPreview } from "@/components/home/PricingPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Converter Hub — Online PDF Tools, Convert & Compress",
  description:
    "Convert PDF online, compress PDF, merge PDF online, and use a free PDF editor. Premium online PDF tools in one private workspace.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoBar />
      <ToolsPreview />
      <Features />
      <HowItWorks />
      <AISection />
      <PricingPreview />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
