import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Pipevora plumbing services in Austin, TX: leak detection & repair, drain cleaning, water heater services, kitchen & bathroom plumbing, and pipe repair.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesSection hideButton />
      <WorkSection />
    </>
  );
}
