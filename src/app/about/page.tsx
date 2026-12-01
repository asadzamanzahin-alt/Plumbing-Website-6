import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { WhySection } from "@/components/sections/WhySection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Get to know Pipevora — licensed and insured Austin plumbing professionals focused on clear estimates, careful workmanship, and respect for your home.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection hideButton />
      <BenefitsSection topPadding />
      <WhySection />
    </>
  );
}
