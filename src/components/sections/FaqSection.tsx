"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { siteContent } from "@/content/site";
import { Reveal } from "@/components/MotionReveal";

export function FaqSection() {
  const { faq } = siteContent;
  const prefersReduced = useReducedMotion();

  // First item open by default, multiple items can be open simultaneously
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set([faq.items[0].id])
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="faq"
      className="scroll-mt-[72px] bg-[#F6F8FC] px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[40px] min-[1200px]:grid-cols-[473px_663px] min-[1200px]:gap-[64px]">
        {/* Left sticky intro */}
        <Reveal className="min-[1200px]:sticky min-[1200px]:top-[120px]">
          <div>
            <p className="type-eyebrow">{faq.eyebrow}</p>
            <h2 className="type-h2 mt-3">
              {faq.headingLine1}
              <br />
              {faq.headingLine2}
            </h2>
            <p className="type-lead mt-4">{faq.lead}</p>
            <div className="mt-7">
              <Link
                href={faq.button.href}
                className="btn-base btn-dark w-full min-[810px]:w-[179px]"
              >
                {faq.button.label}
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Right accordion list */}
        <Reveal delay={0.08}>
          <div className="flex flex-col gap-[12px]">
            {faq.items.map((item) => {
              const isOpen = openIds.has(item.id);
              const contentId = `faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-[#DDE1EC] bg-white px-[24px] py-[20px]"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[6px] text-left"
                    >
                      <span className="font-heading text-[18px] font-medium leading-[25.2px] text-[#14162B]">
                        {item.q}
                      </span>
                      <span
                        className={`inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                          isOpen
                            ? "bg-[#C9CCF8] text-[#6B67F0]"
                            : "bg-[#F6F8FC] text-[#14162B]"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus
                          className={`h-[18px] w-[18px] transition-transform duration-300 ease-out ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                          strokeWidth={1.75}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={contentId}
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReduced ? 0 : 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="type-body pt-3">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
