import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Drill,
  Factory,
  Gauge,
  Hammer,
  MessageCircle,
  PhoneCall,
  Wrench,
} from "lucide-react";
import { ServiceInquiryFormClient } from "@/components/services/ServiceInquiryFormClient";
import { ServicesEngineeringSections } from "@/components/services/ServicesEngineeringSections";
import {
  getPublishedProducts,
  getPublishedServices,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: "Our Engineering Services",
    description: settings.servicesPage.heroSubtitle,
  };
}

const SERVICE_ICONS = [Factory, Cog, Gauge, Wrench, Hammer, Drill];

export default async function ServicesPage() {
  const [services, products, settings] = await Promise.all([
    getPublishedServices(),
    getPublishedProducts(),
    getWebsiteSettings(),
  ]);

  const { servicesPage, company } = settings;
  const primaryPhone = company.phones[0]?.number || "076 333 3191";
  const secondaryPhone = company.phones[1]?.number || "070 333 3191";
  const whatsappUrl = buildWhatsAppUrl(
    company.whatsappInternational,
    undefined,
    `Hello ${company.name}, I would like to discuss your engineering and machinery manufacturing services.`
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-brand-dark py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/40 bg-brand-forest/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-light">
              <Wrench className="h-3.5 w-3.5 text-brand-primary" />
              {servicesPage.heroBadge}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {servicesPage.heroTitle}
            </h1>
            <p className="mt-3 font-heading text-base font-semibold text-brand-light sm:text-xl">
              {servicesPage.heroSupportingHeading}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {servicesPage.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <a
                href="#core-services"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-brand-secondary"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-brand-dark"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-brand-forest/60 p-2 shadow-2xl">
              <img
                src={
                  servicesPage.heroImage ||
                  "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"
                }
                alt={`${company.name} Industrial Machinery`}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR CORE SERVICES (DYNAMIC FROM FIRESTORE SERVICES COLLECTION) */}
      <section id="core-services" className="bg-brand-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              {servicesPage.coreBadge}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {servicesPage.coreHeading}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              {servicesPage.coreSubheading}
            </p>
          </div>

          {services.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
              {services.map((service, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length]!;
                const serviceWhatsApp = buildWhatsAppUrl(
                  company.whatsappInternational,
                  undefined,
                  `Hello ${company.name}, I would like to inquire about ${service.title}.`
                );

                return (
                  <article
                    key={service.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-tint sm:aspect-[16/10]">
                      <img
                        src={
                          service.image ||
                          "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"
                        }
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-dark text-white shadow sm:bottom-3 sm:left-3 sm:h-10 sm:w-10 sm:rounded-xl">
                        <Icon className="h-4 w-4 text-brand-light sm:h-5 sm:w-5" />
                      </div>
                      <span className="absolute right-2 top-2 max-w-[65%] truncate rounded-full bg-brand-dark/90 px-2 py-0.5 text-[10px] font-semibold text-white sm:right-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px]">
                        {service.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-3 sm:p-6">
                      <h3 className="font-heading text-sm font-bold leading-snug text-brand-dark sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 flex-1 text-xs leading-relaxed text-ink-secondary sm:mt-2.5 sm:line-clamp-none sm:text-sm">
                        {service.description}
                      </p>

                      {service.highlights && service.highlights.length > 0 ? (
                        <ul className="mt-3 hidden space-y-1.5 border-t border-surface-border pt-3 sm:mt-4 sm:block sm:pt-4">
                          {service.highlights.slice(0, 3).map((item, hIdx) => (
                            <li
                              key={hIdx}
                              className="flex items-start gap-2 text-xs font-medium text-ink-main"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <div className="mt-3 flex flex-col gap-1.5 border-t border-surface-border pt-3 sm:mt-5 sm:flex-row sm:items-center sm:gap-2 sm:pt-4">
                        <Link
                          href="#service-inquiry"
                          className="inline-flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-brand-primary px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-brand-secondary sm:px-4 sm:py-2.5 sm:text-xs"
                        >
                          Inquire Now
                          <ArrowRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                        </Link>
                        <a
                          href={serviceWhatsApp}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp about ${service.title}`}
                          className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-brand-primary/30 bg-brand-tint px-3 py-2 text-[11px] font-semibold text-brand-dark transition-colors hover:bg-brand-light sm:px-3.5 sm:py-2.5 sm:text-xs"
                        >
                          <MessageCircle className="h-3 w-3 shrink-0 text-brand-primary sm:h-3.5 sm:w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-surface-border bg-white p-8 text-center text-sm text-ink-secondary">
              Engineering services managed via the Admin Dashboard will appear here.
            </div>
          )}
        </div>
      </section>

      {/* 3–7. REPAIR, HYDRAULIC WORKS, PRODUCTS SHOWCASE, WHY CHOOSE, PROCESS TIMELINE */}
      <ServicesEngineeringSections
        servicesPage={servicesPage}
        products={products}
      />

      {/* 8. SERVICE INQUIRY SECTION */}
      <section
        id="service-inquiry"
        className="border-t border-surface-border bg-brand-tint py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              Service Inquiry
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {servicesPage.inquiryHeading}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
              {servicesPage.inquiryDescription}
            </p>
          </div>

          <ServiceInquiryFormClient
            whatsappInternational={company.whatsappInternational}
            whatsappNumber={company.whatsappNumber}
          />
        </div>
      </section>

      {/* 9. FINAL CALL-TO-ACTION */}
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {servicesPage.ctaHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-brand-light/90">
            {servicesPage.ctaDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-brand-secondary"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              WhatsApp Us
            </a>
            <a
              href={buildTelHref(primaryPhone)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-dark shadow-lg transition-colors hover:bg-brand-light"
            >
              <PhoneCall className="h-4 w-4 shrink-0 text-brand-primary" />
              Call {primaryPhone}
            </a>
            {secondaryPhone && secondaryPhone !== primaryPhone ? (
              <a
                href={buildTelHref(secondaryPhone)}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-brand-forest px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-dark"
              >
                <PhoneCall className="h-4 w-4 shrink-0" />
                {secondaryPhone}
              </a>
            ) : null}
            <Link
              href="/products"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-dark"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
