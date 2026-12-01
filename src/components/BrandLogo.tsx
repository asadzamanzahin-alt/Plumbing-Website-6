import Link from "next/link";
import { Droplet } from "lucide-react";

interface BrandLogoProps {
  darkText?: boolean;
  className?: string;
}

export function BrandLogo({ darkText = true, className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-[#6B67F0] focus-visible:outline-offset-2 ${className}`}
      aria-label="Pipevora Home"
    >
      <span
        className="inline-flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[8px] bg-[#6B67F0]"
        aria-hidden="true"
      >
        <Droplet className="h-[16px] w-[16px] text-white" strokeWidth={1.75} />
      </span>
      <span
        className={`font-heading text-[22px] font-semibold leading-none tracking-[-0.02em] ${
          darkText ? "text-[#14162B]" : "text-white"
        }`}
      >
        Pipevora
      </span>
    </Link>
  );
}

export function WaterDropWatermark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 180"
      fill="none"
      className="pointer-events-none absolute -right-5 -top-5 h-[170px] w-[132px] select-none"
    >
      <path
        d="M70 12C70 12 126 76 126 116C126 146.928 100.928 172 70 172C39.0721 172 14 146.928 14 116C14 76 70 12 70 12Z"
        stroke="rgba(255, 255, 255, 0.5)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
