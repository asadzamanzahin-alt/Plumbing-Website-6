"use client";

import {
  BadgeCheck,
  CalendarCheck,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { siteContent, type BenefitItem } from "@/content/site";
import { Reveal } from "@/components/MotionReveal";

const iconMap: Record<BenefitItem["icon"], typeof ShieldCheck> = {
  "shield-check": ShieldCheck,
  "calendar-check": CalendarCheck,
  receipt: Receipt,
  "badge-check": BadgeCheck,
};

export function BenefitsSection({ topPadding = false }: { topPadding?: boolean }) {
  return (
    <section
      className={`bg-[#F6F8FC] px-[20px] pb-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px] ${
        topPadding ? "pt-[96px]" : "pt-0"
      }`}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[20px] min-[810px]:grid-cols-2 min-[1200px]:grid-cols-4">
        {siteContent.benefits.map((item, idx) => {
          const Icon = iconMap[item.icon];
          return (
            <Reveal key={item.title} delay={idx * 0.08}>
              <div className="flex h-full min-h-[261px] flex-col rounded-[14px] border border-[#DDE1EC] bg-white p-[28px]">
                <div
                  className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[10px] bg-[#C9CCF8]"
                  aria-hidden="true"
                >
                  <Icon className="h-[22px] w-[22px] text-[#6B67F0]" strokeWidth={1.5} />
                </div>
                <h3 className="type-h3 mt-6 max-w-[229px]">{item.title}</h3>
                <p className="type-body mt-2.5">{item.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
