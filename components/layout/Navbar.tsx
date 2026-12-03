"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X, FileText } from "lucide-react";
import { CompanyLogo } from "@/components/layout/CompanyLogo";
import { buildTelHref } from "@/lib/utils/whatsapp";
import type { WebsiteSettings } from "@/types";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

interface NavbarProps {
  settings: WebsiteSettings;
  logoUrl: string | null;
}

export function Navbar({ settings, logoUrl }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      {/* Top Info Strip */}
      <div className="hidden border-b border-brand-light bg-brand-tint sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs text-brand-dark sm:px-6 lg:px-8">
          <span className="truncate font-medium">
            {settings.company.primaryAddress}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={buildTelHref(primaryPhone)}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-dark hover:text-brand-primary transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-brand-primary" />
              {primaryPhone}
            </a>
            <span className="text-brand-forest/40">|</span>
            <a
              href={`mailto:${settings.company.email}`}
              className="hover:text-brand-primary transition-colors"
            >
              {settings.company.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <CompanyLogo
          logoUrl={logoUrl}
          companyName={settings.company.name}
          tagline="Coir & Industrial Machinery"
          variant="light"
        />

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-brand-tint text-brand-primary"
                    : "text-brand-dark hover:bg-brand-tint/70 hover:text-brand-primary"
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-brand-primary" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/quote"
            className="hidden items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 sm:inline-flex"
          >
            <FileText className="h-4 w-4" />
            Get a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-surface-border p-2 text-brand-dark hover:bg-brand-tint lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="border-t border-surface-border bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-brand-light text-brand-dark"
                      : "text-brand-dark hover:bg-brand-tint"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary"
            >
              <FileText className="h-4 w-4" />
              Get a Quote
            </Link>
            <a
              href={buildTelHref(primaryPhone)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg border border-brand-primary/30 bg-brand-tint px-4 py-2.5 text-sm font-semibold text-brand-dark"
            >
              <Phone className="h-4 w-4 text-brand-primary" />
              Call {primaryPhone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
