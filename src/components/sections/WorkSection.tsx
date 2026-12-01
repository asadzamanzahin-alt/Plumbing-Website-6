"use client";

import Image from "next/image";
import { siteContent } from "@/content/site";
import { Reveal } from "@/components/MotionReveal";

export function WorkSection() {
  const { work } = siteContent;

  return (
    <section
      id="work"
      className="scroll-mt-[72px] bg-white px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="type-eyebrow">{work.eyebrow}</p>
          <h2 className="type-h2 mt-3">
            {work.headingLine1}
            <br />
            {work.headingLine2}
          </h2>
          <p className="type-lead mt-4">{work.lead}</p>
        </Reveal>

        <div className="mt-[48px] grid grid-cols-1 gap-[20px] min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3">
          {work.items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08}>
              <article className="group flex h-full min-h-[474px] flex-col overflow-hidden rounded-[16px] border border-[#DDE1EC] bg-white">
                <div className="relative h-[276px] w-full shrink-0 overflow-hidden bg-[#F6F8FC]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 809px) 92vw, (max-width: 1199px) 46vw, 387px"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex flex-1 flex-col p-[24px]">
                  <div>
                    <span className="inline-block rounded-full bg-[#C9CCF8] px-[10px] py-[4px] text-[14px] font-medium leading-[18px] text-[#14162B]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="type-h3 mt-3">{item.title}</h3>
                  <p className="type-body mt-2">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
