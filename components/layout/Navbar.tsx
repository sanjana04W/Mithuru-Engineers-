"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Home,
  Image as ImageIcon,
  Info,
  Mail,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Wrench,
  X,
} from "lucide-react";
import { CompanyLogo } from "@/components/layout/CompanyLogo";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import type { WebsiteSettings } from "@/types";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About Us", icon: Info },
  { href: "/products", label: "Products", icon: Package },
  { href: "/services", label: "Services", icon: Wrench },
  { href: "/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/contact", label: "Contact Us", icon: Mail },
];

interface NavbarProps {
  settings: WebsiteSettings;
  logoUrl: string | null;
}

export function Navbar({ settings, logoUrl }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";
  const whatsappUrl = buildWhatsAppUrl(settings.company.whatsappInternational);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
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
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-brand-dark transition-colors hover:text-brand-primary"
              >
                <Phone className="h-3.5 w-3.5 text-brand-primary" />
                {primaryPhone}
              </a>
              <span className="text-brand-forest/40">|</span>
              <a
                href={`mailto:${settings.company.email}`}
                className="transition-colors hover:text-brand-primary"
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
            tagline={settings.company.navbarTagline || settings.company.tagline}
            variant="light"
          />

          {/* Desktop Links */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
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
              className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 sm:inline-flex"
            >
              <FileText className="h-4 w-4 shrink-0" />
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-surface-border p-2 text-brand-dark hover:bg-brand-tint lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Right-Side Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="animate-slide-in-right relative flex w-72 max-w-[85vw] flex-col border-l border-white/10 bg-brand-dark text-white shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-4">
              <div onClick={() => setMobileOpen(false)}>
                <CompanyLogo
                  logoUrl={logoUrl}
                  companyName={settings.company.name}
                  tagline={settings.company.navbarTagline || settings.company.tagline}
                  variant="dark"
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="shrink-0 rounded-lg p-1.5 text-brand-light hover:bg-brand-forest"
                aria-label="Close navigation drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-brand-primary text-white shadow-sm"
                        : "text-brand-light/90 hover:bg-brand-forest hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-2 border-t border-white/10 p-3">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-secondary"
              >
                <FileText className="h-4 w-4 shrink-0" />
                Get a Quote
              </Link>
              <a
                href={buildTelHref(primaryPhone)}
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-forest/80 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-forest"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-light" />
                Call {primaryPhone}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-brand-light hover:bg-brand-forest/60"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                WhatsApp Us
              </a>
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
