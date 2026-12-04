import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Drill,
  Factory,
  FileText,
  Gauge,
  Hammer,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import {
  getPublishedServices,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: settings.servicesPage.heroTitle,
    description: settings.servicesPage.heroSubtitle,
  };
}

const SERVICE_ICONS = [Factory, Cog, Gauge, Wrench, Hammer, Drill];
const WHY_CHOOSE_ICONS = [Cog, Factory, Wrench, Users];

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getPublishedServices(),
    getWebsiteSettings(),
  ]);

  const { servicesPage } = settings;
  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";
  const whatsappUrl = buildWhatsAppUrl(
    settings.company.whatsappInternational,
    undefined,
    `Hello ${settings.company.name}, I would like to discuss your engineering and machinery manufacturing services.`
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-brand-dark py-20 text-white sm:py-24">
        <div className="absolute inset-0">
          <img
            src={
              servicesPage.heroImage ||
              settings.homepage.heroImage ||
              "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"
            }
            alt={`${settings.company.name} Industrial Machinery and Hydraulic Services`}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-forest/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/40 bg-brand-forest/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-light">
              <Wrench className="h-3.5 w-3.5 text-brand-primary" />
              {servicesPage.heroBadge}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {servicesPage.heroTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-light/90 sm:text-lg">
              {servicesPage.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-brand-secondary"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-brand-dark"
              >
                <FileText className="h-4 w-4" />
                Request a Quotation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE ENGINEERING SERVICES */}
      <section className="bg-brand-tint py-16 sm:py-20">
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
                  settings.company.whatsappInternational,
                  undefined,
                  `Hello ${settings.company.name}, I would like to inquire about your ${service.title} service.`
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
                          href={`/contact?subject=${encodeURIComponent(service.title)}`}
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

      {/* 3. MACHINERY MANUFACTURING CAPABILITIES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                {servicesPage.capabilitiesBadge}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {servicesPage.capabilitiesHeading}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                {servicesPage.capabilitiesSubheading}
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-brand-dark/20 bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-tint"
            >
              Browse Full Catalog
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
            {servicesPage.capabilities.map((cap, idx) => (
              <Link
                key={`${cap.title}-${idx}`}
                href={`/products?category=${encodeURIComponent(cap.category)}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition-all hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-brand-tint">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <h3 className="font-heading text-sm font-bold leading-snug text-brand-dark transition-colors group-hover:text-brand-primary sm:text-lg">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-secondary sm:mt-2 sm:line-clamp-none sm:text-sm">
                    {cap.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-brand-primary sm:mt-4 sm:gap-1.5 sm:text-xs">
                    Explore Machines
                    <ArrowRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE MITHURU ENGINEERS */}
      <section className="bg-brand-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              {servicesPage.whyChooseBadge}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {servicesPage.whyChooseHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicesPage.whyChoosePoints.map((item, idx) => {
              const Icon = WHY_CHOOSE_ICONS[idx % WHY_CHOOSE_ICONS.length]!;
              return (
                <div
                  key={`${item.title}-${idx}`}
                  className="rounded-2xl border border-brand-light bg-white p-6 shadow-card transition-all hover:border-brand-primary/40 hover:shadow-soft"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                    <Icon className="h-5 w-5 text-brand-primary" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-dark">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HOW TO GET OUR SERVICES (4 STEPS) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              {servicesPage.processBadge}
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {servicesPage.processHeading}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
              {servicesPage.processSubheading}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicesPage.processSteps.map((item, idx) => (
              <div
                key={`${item.step}-${idx}`}
                className="relative rounded-2xl border border-surface-border bg-brand-tint/50 p-6 shadow-card"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-dark font-heading text-base font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA SECTION (WHATSAPP & CALL NOW) */}
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-forest text-brand-light">
            <ShieldCheck className="h-6 w-6 text-brand-primary" />
          </div>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {servicesPage.ctaHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-brand-light/90">
            {servicesPage.ctaDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-brand-secondary"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <a
              href={buildTelHref(primaryPhone)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-brand-dark shadow-lg transition-colors hover:bg-brand-light"
            >
              <PhoneCall className="h-4 w-4 text-brand-primary" />
              Call Now ({primaryPhone})
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-brand-forest px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-dark"
            >
              <FileText className="h-4 w-4" />
              Request a Quotation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
