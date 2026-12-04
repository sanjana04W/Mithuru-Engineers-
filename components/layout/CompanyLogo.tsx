import Link from "next/link";
import { Cog } from "lucide-react";

interface CompanyLogoProps {
  logoUrl: string | null;
  companyName: string;
  tagline?: string;
  href?: string;
  variant?: "light" | "dark";
}

export function CompanyLogo({
  logoUrl,
  companyName,
  tagline,
  href = "/",
  variant = "light",
}: CompanyLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-3 focus:outline-none group"
    >
      {logoUrl ? (
        <div
          className={`flex items-center justify-center rounded-lg ${
            isDark ? "bg-white px-2.5 py-1.5 shadow-sm" : "bg-white"
          }`}
        >
          {/* Preserves official logo artwork at original colors & proportions */}
          <img
            src={logoUrl}
            alt={`${companyName} official logo`}
            className="h-11 sm:h-12 w-auto max-w-[180px] object-contain"
          />
        </div>
      ) : (
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
            isDark
              ? "border-white/20 bg-white text-brand-dark"
              : "border-brand-light bg-brand-tint text-brand-dark"
          }`}
          aria-hidden="true"
        >
          <Cog className="h-6 w-6 text-brand-primary" />
        </div>
      )}

      <div className="flex min-w-0 flex-col">
        <span
          className={`whitespace-nowrap font-heading text-base font-bold leading-tight tracking-tight sm:text-lg ${
            isDark ? "text-white" : "text-brand-dark"
          }`}
        >
          {companyName}
        </span>
        {tagline ? (
          <span
            className={`truncate text-[11px] font-medium leading-tight ${
              isDark ? "text-brand-light/90" : "text-ink-secondary"
            }`}
          >
            {tagline}
          </span>
        ) : null}
      </div>
    </Link>
  );
}
