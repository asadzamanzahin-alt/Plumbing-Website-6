"use client";

import Link from "next/link";
import { siteContent } from "@/content/site";
import { Reveal } from "@/components/MotionReveal";

export function PricingSection() {
  const { pricing } = siteContent;

  return (
    <section
      id="pricing"
      className="scroll-mt-[72px] bg-white px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="type-eyebrow">{pricing.eyebrow}</p>
          <h2 className="type-h2 mt-3">{pricing.heading}</h2>
          <p className="type-lead mt-4">{pricing.lead}</p>
        </Reveal>

        <div className="mt-[48px] grid grid-cols-1 gap-[20px] min-[1024px]:grid-cols-3">
          {pricing.plans.map((plan, idx) => {
            const isFeatured = Boolean(plan.featured);
            return (
              <Reveal key={plan.name} delay={idx * 0.08}>
                <article
                  className={`flex h-full min-h-[492px] flex-col justify-between rounded-[16px] p-[32px] ${
                    isFeatured
                      ? "border border-[#6B67F0] bg-[#C9CCF8]"
                      : "border border-[#DDE1EC] bg-white"
                  }`}
                >
                  <div>
                    <div className="flex min-h-[30px] items-center justify-between gap-2">
                      {plan.badge ? (
                        <span className="inline-block rounded-full bg-[#6B67F0] px-[12px] py-[6px] text-[12px] font-semibold uppercase leading-none tracking-[1.4px] text-white min-[1200px]:text-[13px]">
                          {plan.badge}
                        </span>
                      ) : (
                        <span className="sr-only">Standard option</span>
                      )}
                    </div>

                    <h3 className="type-h3 mt-4">{plan.name}</h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-[16px] text-[#545871]">From</span>
                      <span className="type-price">{plan.price}</span>
                    </div>

                    <hr
                      className={`my-6 border-t ${
                        isFeatured
                          ? "border-[#6B67F0]/20"
                          : "border-[#E8EBF3]"
                      }`}
                    />

                    <div>
                      <p className="text-[15px] font-semibold text-[#14162B]">
                        Best for
                      </p>
                      <p className="type-body mt-1.5">{plan.bestFor}</p>
                    </div>

                    <div className="mt-5">
                      <p className="text-[15px] font-semibold text-[#14162B]">
                        Includes
                      </p>
                      <p className="type-body mt-1.5">{plan.includes}</p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        plan.preselectService
                      )}`}
                      className={`btn-base w-full ${
                        plan.style === "purple" ? "btn-purple" : "btn-outline"
                      }`}
                    >
                      {plan.button}
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-8 max-w-[760px] text-center text-[14px] leading-[21.7px] text-[#545871]">
            {pricing.footnote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
