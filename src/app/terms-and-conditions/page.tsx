import type { Metadata } from "next";
import Link from "next/link";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Service terms, upfront estimates, and workmanship warranty information for Pipevora.",
};

export default function TermsPage() {
  return (
    <section className="bg-white px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]">
      <div className="mx-auto max-w-[760px]">
        <p className="type-eyebrow">LEGAL</p>
        <h1 className="type-h2 mt-3">Terms &amp; Conditions</h1>
        <p className="type-lead mt-4">
          These terms outline how estimates, service visits, and warranties work
          with Pipevora.
        </p>

        <div className="mt-8 space-y-6 text-[16px] leading-[25.6px] text-[#545871]">
          <div>
            <h2 className="type-h3">Estimates &amp; Scope</h2>
            <p className="mt-2">
              Starting rates shown on our website apply to standard jobs in the
              Austin metro area. Before any work begins, your plumber will
              explain the recommended scope and provide a clear written price.
            </p>
          </div>
          <div>
            <h2 className="type-h3">Workmanship Warranty</h2>
            <p className="mt-2">
              All workmanship is backed by a 12-month warranty. Parts and
              fixtures carry their respective manufacturer warranties.
            </p>
          </div>
          <div>
            <h2 className="type-h3">Contact</h2>
            <p className="mt-2">
              For questions about service terms, contact{" "}
              <a
                href={siteContent.brand.emailHref}
                className="font-medium text-[#6B67F0] underline underline-offset-4"
              >
                {siteContent.brand.email}
              </a>{" "}
              or call{" "}
              <a
                href={siteContent.brand.phoneHref}
                className="font-medium text-[#6B67F0] underline underline-offset-4"
              >
                {siteContent.brand.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-10">
          <Link href="/" className="btn-base btn-outline">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
