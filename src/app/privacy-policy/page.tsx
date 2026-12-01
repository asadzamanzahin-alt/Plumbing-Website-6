import type { Metadata } from "next";
import Link from "next/link";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Pipevora handles contact form submissions and customer privacy.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]">
      <div className="mx-auto max-w-[760px]">
        <p className="type-eyebrow">LEGAL</p>
        <h1 className="type-h2 mt-3">Privacy Policy</h1>
        <p className="type-lead mt-4">
          Pipevora respects your privacy and collects only the details needed to
          respond to your plumbing service requests and communicate about
          scheduled visits.
        </p>

        <div className="mt-8 space-y-6 text-[16px] leading-[25.6px] text-[#545871]">
          <div>
            <h2 className="type-h3">Information We Collect</h2>
            <p className="mt-2">
              When you submit a service request through our contact form, we
              collect your name, email address, optional phone number, service
              selection, preferred appointment date, and any project notes you
              provide.
            </p>
          </div>
          <div>
            <h2 className="type-h3">How We Use Information</h2>
            <p className="mt-2">
              Your details are used solely to review your plumbing issue,
              provide an estimate, and coordinate service visits in the{" "}
              {siteContent.brand.serviceAreaFull}. We never sell or rent your
              contact information.
            </p>
          </div>
          <div>
            <h2 className="type-h3">Questions</h2>
            <p className="mt-2">
              If you would like to update or remove your request details, please
              email{" "}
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
