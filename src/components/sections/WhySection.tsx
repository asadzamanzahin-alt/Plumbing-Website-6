"use client";

import { pastelTokens, siteContent, type WhyItem } from "@/content/site";
import { WaterDropWatermark } from "@/components/BrandLogo";
import { Reveal } from "@/components/MotionReveal";

function WhyCard({ card, wide = false }: { card: WhyItem; wide?: boolean }) {
  const palette = pastelTokens[card.colour];

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-[14px] p-[32px] ${
        wide ? "min-h-[240px]" : "min-h-[247px]"
      }`}
      style={{ backgroundColor: palette.bg }}
    >
      <WaterDropWatermark />
      <div className="relative z-10">
        <span className="type-big-number block">{card.n}</span>
      </div>
      <div className="relative z-10 mt-6">
        <h3 className="type-h3">{card.title}</h3>
        <p className="type-body mt-2 text-[#14162B]/75">{card.text}</p>
      </div>
    </div>
  );
}

export function WhySection() {
  const { why } = siteContent;
  const [firstCard, ...restCards] = why.cards;

  return (
    <section
      id="why"
      className="scroll-mt-[72px] bg-[#F6F8FC] px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Top bento row: Intro left + wide card 01 right */}
        <div className="grid grid-cols-1 items-center gap-[32px] min-[1200px]:grid-cols-[578px_578px] min-[1200px]:gap-[44px]">
          <Reveal>
            <div>
              <p className="type-eyebrow">{why.eyebrow}</p>
              <h2 className="type-h2 mt-3">
                {why.headingLine1}
                <br />
                {why.headingLine2}
              </h2>
              <p className="type-lead mt-4">{why.lead}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <WhyCard card={firstCard} wide />
          </Reveal>
        </div>

        {/* Bottom row: 3 cards */}
        <div className="mt-[20px] grid grid-cols-1 gap-[20px] min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3">
          {restCards.map((card, idx) => (
            <Reveal key={card.n} delay={(idx + 1) * 0.08}>
              <WhyCard card={card} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
