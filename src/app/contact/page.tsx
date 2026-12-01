import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a plumbing service visit or request an upfront estimate from Pipevora in Austin, TX.",
};

export default function ContactPage() {
  return <ContactSection />;
}
