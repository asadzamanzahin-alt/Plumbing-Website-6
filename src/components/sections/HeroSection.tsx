import Image from "next/image";
import Link from "next/link";
import { Check, Droplet, MapPin } from "lucide-react";
import { siteContent } from "@/content/site";
import { HeroFade } from "@/components/MotionReveal";

export function HeroSection() {
  const { hero } = siteContent;

  return (
    <section className="bg-[#F6F8FC] px-[20px] pb-[72px] pt-[36px] min-[810px]:px-[32px] min-[810px]:pb-[96px] min-[810px]:pt-[48px] min-[1200px]:px-[40px] min-[1200px]:pt-[56px]">
      <HeroFade className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[40px] min-[1200px]:grid-cols-[572px_574px] min-[1200px]:gap-[54px]">
        {/* Left copy column */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DDE1EC] bg-white px-[14px] py-[8px]">
            <Droplet
              className="h-[15px] w-[15px] shrink-0 text-[#6B67F0]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="type-eyebrow !text-[12px] !leading-none tracking-[1.2px] min-[810px]:!text-[13px]">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="type-h1 mt-6">
            {hero.headingLine1}
            <br />
            {hero.headingLine2}
          </h1>

          <p className="type-lead mt-5 max-w-[540px]">{hero.lead}</p>

          <ul className="mt-6 flex flex-col gap-[10px]">
            {hero.checklist.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span
                  className="inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#6B67F0]"
                  aria-hidden="true"
                >
                  <Check className="h-[14px] w-[14px] text-white" strokeWidth={2.5} />
                </span>
                <span className="text-[16px] leading-[24px] text-[#545871]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-[32px] flex flex-col gap-[12px] min-[810px]:flex-row min-[810px]:items-center">
            <Link
              href={hero.primaryButton.href}
              className="btn-base btn-dark w-full min-[810px]:w-[156px]"
            >
              {hero.primaryButton.label}
            </Link>
            <Link
              href={hero.secondaryButton.href}
              className="btn-base btn-outline w-full min-[810px]:w-[167px]"
            >
              {hero.secondaryButton.label}
            </Link>
          </div>
        </div>

        {/* Right image mosaic */}
        <div className="grid grid-cols-2 gap-[12px] min-[810px]:gap-[18px] min-[1200px]:grid-cols-[278px_278px]">
          {/* Left tall photo + overlapping estimate note card */}
          <div className="relative h-[300px] overflow-hidden rounded-[18px] bg-[#E8EBF3] min-[810px]:h-[440px] min-[1200px]:h-[500px]">
            <Image
              src={hero.mosaic.leftImage.src}
              alt={hero.mosaic.leftImage.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 809px) 46vw, (max-width: 1199px) 44vw, 278px"
              className="object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3 rounded-[12px] bg-white px-[14px] py-[12px] shadow-[0_1px_2px_rgba(20,22,43,0.12),0_4px_10px_rgba(20,22,43,0.08)] min-[810px]:bottom-4 min-[810px]:left-4 min-[810px]:right-auto min-[810px]:w-[246px] min-[810px]:px-[16px] min-[810px]:py-[14px]">
              <p className="text-[14px] font-semibold leading-[19px] text-[#14162B] min-[810px]:text-[15px] min-[810px]:leading-[20px]">
                {hero.mosaic.noteCard.title}
              </p>
              <p className="mt-1 text-[13px] leading-[18px] text-[#545871] min-[810px]:text-[14px] min-[810px]:leading-[20px]">
                {hero.mosaic.noteCard.text}
              </p>
            </div>
          </div>

          {/* Right column: Mint Austin area card + Portrait photo */}
          <div className="flex flex-col gap-[12px] min-[810px]:gap-[16px]">
            <div className="flex min-h-[116px] flex-col justify-center rounded-[18px] bg-[#AEE0D0] p-[16px] min-[810px]:h-[146px] min-[810px]:p-[20px]">
              <MapPin
                className="h-[20px] w-[20px] text-[#14162B]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h2 className="font-heading mt-2.5 text-[18px] font-semibold leading-[24px] text-[#14162B] min-[810px]:text-[20px] min-[810px]:leading-[26px]">
                {hero.mosaic.areaCard.title}
              </h2>
              <p className="mt-1 text-[13px] leading-[18px] text-[#14162B]/75 min-[810px]:text-[14px] min-[810px]:leading-[20px]">
                {hero.mosaic.areaCard.text}
              </p>
            </div>

            <div className="relative h-[172px] flex-1 overflow-hidden rounded-[18px] bg-[#E8EBF3] min-[810px]:h-[278px] min-[1200px]:h-[338px]">
              <Image
                src={hero.mosaic.rightImage.src}
                alt={hero.mosaic.rightImage.alt}
                fill
                priority
                sizes="(max-width: 809px) 46vw, (max-width: 1199px) 44vw, 278px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </HeroFade>
    </section>
  );
}
