import Link from "next/link";
import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { CompanyLogo } from "@/components/layout/CompanyLogo";
import { PRODUCT_CATEGORIES } from "@/lib/constants/defaults";
import { buildTelHref } from "@/lib/utils/whatsapp";
import type { ServiceItem, WebsiteSettings } from "@/types";

interface FooterProps {
  settings: WebsiteSettings;
  logoUrl: string | null;
  services: ServiceItem[];
}

export function Footer({ settings, logoUrl, services }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <CompanyLogo
              logoUrl={logoUrl}
              companyName={settings.company.name}
              variant="dark"
            />
            <p className="text-sm leading-relaxed text-brand-light/90">
              {settings.footer.description}
            </p>
            {settings.company.facebookUrl ? (
              <div className="pt-1">
                <a
                  href={settings.company.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-brand-forest px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-primary"
                >
                  Facebook Official Page
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : null}
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-light">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/" className="hover:text-brand-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-brand-light transition-colors">
                  Machinery Products
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-light transition-colors">
                  Engineering Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-light transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-brand-light transition-colors">
                  Request a Quotation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-light transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories & Services */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-light">
              Machinery & Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="hover:text-brand-light transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
              {services.slice(0, 3).map((service) => (
                <li key={service.id}>
                  <Link
                    href="/services"
                    className="text-brand-light/90 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-brand-light">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <span>{settings.company.primaryAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                <a
                  href={`mailto:${settings.company.email}`}
                  className="break-all hover:text-brand-light transition-colors"
                >
                  {settings.company.email}
                </a>
              </li>
              <li className="space-y-1.5 pt-1">
                {settings.company.phones.map((phone, idx) => (
                  <div key={`${phone.number}-${idx}`} className="flex items-center gap-2.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                    <a
                      href={buildTelHref(phone.number)}
                      className="hover:text-brand-light transition-colors"
                    >
                      {phone.number} – {phone.name}
                    </a>
                  </div>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row">
          <p>
            © {year} {settings.footer.copyrightText}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="hover:text-white transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
