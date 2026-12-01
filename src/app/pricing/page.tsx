import type { Metadata } from "next";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent starting rates for common plumbing visits in the Austin metro area, plus answers to frequently asked questions.",
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <FaqSection />
      <JsonLd includeFaq />
    </>
  );
}
