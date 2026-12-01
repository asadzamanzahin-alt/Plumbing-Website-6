import type { Metadata } from "next";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WorkSection } from "@/components/sections/WorkSection";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read homeowner stories across Austin, Round Rock, and Cedar Park about working with Pipevora.",
};

export default function TestimonialsPage() {
  return (
    <>
      <TestimonialsSection />
      <WorkSection />
    </>
  );
}
