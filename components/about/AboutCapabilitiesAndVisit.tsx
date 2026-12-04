import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import type { Product, WebsiteSettings } from "@/types";

interface AboutCapabilitiesAndVisitProps {
  aboutPage: WebsiteSettings["aboutPage"];
  company: WebsiteSettings["company"];
  products: Product[];
}

export function AboutCapabilitiesAndVisit({
  aboutPage,
  company,
  products,
}: AboutCapabilitiesAndVisitProps) {
  const showcasedProducts = products.slice(0, 6);
  const primaryPhone = company.phones[0]?.number || "076 333 3191";
  const whatsappUrl = buildWhatsAppUrl(company.whatsappInternational);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    company.primaryAddress
  )}`;

  return (
    <>
      {/* 6. OUR ENGINEERING CAPABILITIES (DYNAMIC FROM FIRESTORE PRODUCTS) */}
      <section className="border-t border-surface-border bg-brand-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                {aboutPage.capabilitiesBadge}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {aboutPage.capabilitiesHeading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                {aboutPage.coirIndustrySolutions}
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-brand-dark/20 bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark shadow-sm transition-colors hover:bg-brand-light"
            >
              Browse All Products
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          {showcasedProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
              {showcasedProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition-all hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-brand-tint">
                    <img
                      src={product.mainImage}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <span className="truncate text-[10px] font-bold uppercase tracking-wider text-brand-primary sm:text-xs">
                      {product.category}
                    </span>
                    <h3 className="mt-1 font-heading text-sm font-bold leading-snug text-brand-dark sm:text-lg">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-secondary sm:mt-2 sm:line-clamp-3 sm:text-sm">
                      {product.shortDescription}
                    </p>
                    <div className="mt-3 pt-2 sm:mt-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-primary px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-brand-secondary sm:w-auto sm:px-4 sm:py-2.5 sm:text-xs"
                      >
                        View Products
                        <ArrowRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-brand-primary/40 bg-white p-10 text-center">
              <Cog className="mx-auto h-10 w-10 text-brand-primary" />
              <p className="mt-2 text-sm text-ink-secondary">
                Machinery products managed from the Admin Portal will display here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 7. WHY CHOOSE MITHURU ENGINEERS? */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Imagery (2 side-by-side images on mobile) */}
            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-brand-light bg-brand-tint shadow-soft">
                <img
                  src={
                    aboutPage.whyChooseImage ||
                    "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp"
                  }
                  alt={`${company.name} Industrial Machinery`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-2xl border border-brand-light bg-brand-tint">
                  <img
                    src="/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp"
                    alt="Coir Dust Brick Manufacturing Machine"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-brand-light bg-brand-tint">
                  <img
                    src="/images/machinery/6.%20Cube%20Drilling%20Machine.webp"
                    alt="Cube Drilling Machine"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Green Feature Cards */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" />
                {aboutPage.whyChooseBadge}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {aboutPage.whyChooseHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {aboutPage.engineeringServicesOverview}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {aboutPage.whyChoosePoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-brand-light bg-brand-tint p-4 transition-colors hover:border-brand-primary/40 hover:bg-brand-light/40"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                    <span className="text-sm font-semibold leading-snug text-brand-dark">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. VISIT US / GET IN TOUCH */}
      <section className="border-t border-surface-border bg-brand-tint/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              <MapPin className="h-3.5 w-3.5 text-brand-primary" />
              {aboutPage.visitBadge}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {aboutPage.visitHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Workshop Location Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-extrabold text-brand-dark">
                  {company.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {company.primaryAddress}
                </p>

                <div className="mt-4 space-y-2 border-t border-surface-border pt-4 text-sm">
                  <div className="flex items-center gap-2.5 text-ink-main">
                    <Mail className="h-4 w-4 shrink-0 text-brand-primary" />
                    <a
                      href={`mailto:${company.email}`}
                      className="break-all font-medium hover:text-brand-primary"
                    >
                      {company.email}
                    </a>
                  </div>
                  {company.facebookUrl ? (
                    <div className="flex items-center gap-2.5 text-ink-main">
                      <ExternalLink className="h-4 w-4 shrink-0 text-brand-primary" />
                      <a
                        href={company.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-brand-secondary hover:underline"
                      >
                        Official Facebook Page
                      </a>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-dark px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-forest sm:text-sm"
                >
                  <Navigation className="h-4 w-4 shrink-0" />
                  Get Directions
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-brand-primary/30 bg-brand-tint px-4 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-light sm:text-sm"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Direct Contact Numbers Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-xl font-extrabold text-brand-dark">
                  Direct Engineering Contacts
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {company.phones.map((phone, idx) => (
                    <li key={`${phone.number}-${idx}`}>
                      <a
                        href={buildTelHref(phone.number)}
                        className="flex items-center gap-2 rounded-xl border border-surface-border bg-brand-tint/40 px-3.5 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:border-brand-primary/40 hover:bg-brand-light/60"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
                        <span className="truncate">
                          {phone.number} – {phone.name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildTelHref(primaryPhone)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-secondary sm:text-sm"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  Call Us
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-brand-primary bg-brand-tint px-4 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-light sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-brand-primary" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL DARK GREEN CALL-TO-ACTION */}
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-forest/90 via-brand-dark to-brand-forest/90 px-6 py-12 shadow-2xl sm:px-12">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {aboutPage.ctaHeading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-brand-light/90 sm:text-base">
              {aboutPage.ctaDescription}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-dark shadow-lg transition-colors hover:bg-brand-light"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-brand-secondary"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
