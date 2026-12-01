"use client";

import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";
import { Reveal } from "@/components/MotionReveal";

export function AboutSection({ hideButton = false }: { hideButton?: boolean }) {
  const { about } = siteContent;

  return (
    <section
      id="about"
      className="scroll-mt-[72px] bg-white px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[40px] min-[1200px]:grid-cols-[584px_552px] min-[1200px]:gap-[64px]">
        <Reveal>
          <div className="rounded-[24px] bg-[#FCD8AA] p-[16px]">
            <div className="relative aspect-[552/440] w-full overflow-hidden rounded-[16px]">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                loading="lazy"
                sizes="(max-width: 809px) 92vw, (max-width: 1199px) 90vw, 552px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="type-eyebrow">{about.eyebrow}</p>
            <h2 className="type-h2 mt-3">
              {about.headingLine1}
              <br />
              {about.headingLine2}
            </h2>
            <p className="type-lead mt-5">{about.lead}</p>
            {!hideButton && (
              <div className="mt-8">
                <Link
                  href={about.button.href}
                  className="btn-base btn-dark w-full min-[810px]:w-[203px]"
                >
                  {about.button.label}
                </Link>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
