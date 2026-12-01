"use client";

import { Quote, Star } from "lucide-react";
import { siteContent } from "@/content/site";
import { Reveal } from "@/components/MotionReveal";

export function TestimonialsSection() {
  const { testimonials } = siteContent;

  return (
    <section
      id="testimonials"
      className="scroll-mt-[72px] bg-[#F6F8FC] px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="type-eyebrow">{testimonials.eyebrow}</p>
          <h2 className="type-h2 mt-3">
            {testimonials.headingLine1}
            <br />
            {testimonials.headingLine2}
          </h2>
          <p className="type-lead mt-4">{testimonials.lead}</p>
        </Reveal>

        <div className="mt-[48px] grid grid-cols-1 gap-[20px] min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3">
          {testimonials.items.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 0.08}>
              <article className="flex h-full min-h-[365px] flex-col justify-between rounded-[14px] border border-[#DDE1EC] bg-white p-[32px]">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-[16px] w-[16px] fill-[#F5A524] text-[#F5A524]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-[22px] w-[22px] fill-[#C9CCF8] text-[#C9CCF8]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <blockquote className="font-heading mt-6 text-[20px] font-normal leading-[31px] text-[#14162B]">
                    {item.quote}
                  </blockquote>
                </div>

                <div>
                  <hr className="my-6 border-t border-[#E8EBF3]" />
                  <div className="flex items-center gap-3.5">
                    <div
                      className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full bg-[#C9CCF8] text-[15px] font-semibold text-[#6B67F0]"
                      aria-hidden="true"
                    >
                      {item.initials}
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold leading-[20px] text-[#14162B]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[14px] leading-[20px] text-[#545871]">
                        {item.location}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
