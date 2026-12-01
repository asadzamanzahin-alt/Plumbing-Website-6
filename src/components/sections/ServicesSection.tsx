"use client";

import Link from "next/link";
import {
  Bath,
  CookingPot,
  Droplet,
  Filter,
  Thermometer,
  Wrench,
} from "lucide-react";
import {
  pastelTokens,
  siteContent,
  type ServiceItem,
} from "@/content/site";
import { Reveal } from "@/components/MotionReveal";

const serviceIcons: Record<ServiceItem["icon"], typeof Droplet> = {
  droplet: Droplet,
  filter: Filter,
  thermometer: Thermometer,
  "cooking-pot": CookingPot,
  bath: Bath,
  wrench: Wrench,
};

export function ServicesSection({ hideButton = false }: { hideButton?: boolean }) {
  const { services } = siteContent;

  return (
    <section
      id="services"
      className="scroll-mt-[72px] bg-[#F6F8FC] px-[20px] py-[96px] min-[810px]:px-[32px] min-[1200px]:px-[40px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 min-[1200px]:grid-cols-[568px_568px] min-[1200px]:gap-[64px]">
            <div>
              <p className="type-eyebrow">{services.eyebrow}</p>
              <h2 className="type-h2 mt-3">
                {services.headingLine1}
                <br />
                {services.headingLine2}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-5">
              <p className="type-lead">{services.lead}</p>
              {!hideButton && (
                <Link
                  href={services.button.href}
                  className="btn-base btn-dark w-full min-[810px]:w-[168px]"
                >
                  {services.button.label}
                </Link>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-[48px] grid grid-cols-1 gap-[20px] min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3">
          {services.items.map((service, idx) => {
            const Icon = serviceIcons[service.icon];
            const palette = pastelTokens[service.colour];

            return (
              <Reveal key={service.id} delay={idx * 0.08}>
                <article
                  id={service.slug}
                  className="flex h-[280px] scroll-mt-[96px] flex-col justify-between rounded-[14px] p-[24px]"
                  style={{ backgroundColor: palette.bg }}
                >
                  <div>
                    <div
                      className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-[8px]"
                      style={{ backgroundColor: palette.chip }}
                      aria-hidden="true"
                    >
                      <Icon className="h-[20px] w-[20px] text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="type-h3 mt-5">{service.title}</h3>
                  </div>

                  <p className="type-small text-[#14162B]/[0.72]">{service.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
