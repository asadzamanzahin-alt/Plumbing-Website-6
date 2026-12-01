"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteContent } from "@/content/site";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8EBF3] bg-[#F6F8FC]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-[20px] min-[810px]:px-[32px] min-[1200px]:px-[40px]">
        <BrandLogo darkText />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-[32px] min-[810px]:flex"
        >
          {siteContent.nav.links.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[15px] font-medium transition-colors duration-200 hover:text-[#6B67F0] ${
                  active ? "text-[#6B67F0]" : "text-[#14162B]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#6B67F0]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden min-[810px]:block">
          <Link
            href={siteContent.nav.cta.href}
            className="btn-base btn-purple w-[156px]"
          >
            {siteContent.nav.cta.label}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#DDE1EC] bg-white text-[#14162B] transition-colors hover:border-[#6B67F0] hover:text-[#6B67F0] min-[810px]:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-panel"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile full-width dropdown panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-panel"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-[72px] z-40 border-b border-[#DDE1EC] bg-white px-[20px] pb-6 pt-4 shadow-[0_12px_32px_rgba(20,22,43,0.08)] min-[810px]:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {siteContent.nav.links.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-[8px] px-3 py-3 text-[15px] font-medium transition-colors hover:bg-[#F6F8FC] hover:text-[#6B67F0] ${
                      active
                        ? "bg-[#F6F8FC] text-[#6B67F0]"
                        : "text-[#14162B]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[#6B67F0]"
                      />
                    )}
                  </Link>
                );
              })}
              <div className="mt-3 pt-2">
                <Link
                  href={siteContent.nav.cta.href}
                  onClick={() => setMobileOpen(false)}
                  className="btn-base btn-purple w-full"
                >
                  {siteContent.nav.cta.label}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
