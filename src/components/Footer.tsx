import Link from "next/link";
import { siteContent } from "@/content/site";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0E0D2E] px-[20px] pb-[32px] pt-[80px] text-white min-[810px]:px-[32px] min-[1200px]:px-[40px]">
      <div className="mx-auto max-w-[1200px]">
        {/* Top centred block */}
        <div className="flex flex-col items-center text-center">
          <BrandLogo darkText={false} />
          <p className="mt-4 text-[18px] leading-[28px] text-white/[0.68]">
            {siteContent.brand.tagline}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={siteContent.nav.cta.href}
              className="btn-base btn-light min-w-[156px]"
            >
              {siteContent.nav.cta.label}
            </Link>
            <a
              href={siteContent.brand.phoneHref}
              className="btn-base btn-ghost-dark"
            >
              Call {siteContent.brand.phoneDisplay}
            </a>
          </div>
        </div>

        <hr className="my-14 border-t border-white/10" />

        {/* Four columns */}
        <div className="grid grid-cols-1 gap-10 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-[1.2fr_1fr_1fr_1fr] min-[1200px]:gap-12">
          <div>
            <h3 className="text-[15px] font-semibold text-white">
              {siteContent.brand.name}
            </h3>
            <p className="mt-[18px] max-w-[240px] text-[14px] leading-[21.7px] text-white/[0.68]">
              {siteContent.footer.description}
            </p>
          </div>

          <div>
            <h3 className="text-[15px] font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-[18px] flex flex-col gap-[14px]">
              {siteContent.nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] leading-[21px] text-white/[0.68] transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[15px] font-semibold text-white">Services</h3>
            <ul className="mt-[18px] flex flex-col gap-[14px]">
              {siteContent.services.items.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-[14px] leading-[21px] text-white/[0.68] transition-colors duration-200 hover:text-white"
                  >
                    {service.footerLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[15px] font-semibold text-white">Contact</h3>
            <ul className="mt-[18px] flex flex-col gap-[14px]">
              <li>
                <a
                  href={siteContent.brand.phoneHref}
                  className="text-[14px] leading-[21px] text-white/[0.68] transition-colors duration-200 hover:text-white"
                >
                  {siteContent.brand.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteContent.brand.emailHref}
                  className="text-[14px] leading-[21px] text-white/[0.68] transition-colors duration-200 hover:text-white"
                >
                  {siteContent.brand.email}
                </a>
              </li>
              <li className="text-[14px] leading-[21px] text-white/[0.68]">
                {siteContent.brand.serviceAreaFull}
              </li>
            </ul>
          </div>
        </div>

        <hr className="mb-8 mt-14 border-t border-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 text-[14px] leading-[21.7px] text-white/[0.68] min-[810px]:flex-row min-[810px]:items-center">
          <p>© {year} Pipevora. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {siteContent.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
