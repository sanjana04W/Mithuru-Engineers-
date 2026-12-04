import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  FileText,
  Gauge,
  Hammer,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import {
  getPublishedGallery,
  getPublishedProducts,
  getPublishedServices,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const dynamic = "force-dynamic";

const SERVICE_ICONS = [Cog, Gauge, Wrench, Hammer, ShieldCheck];

export default async function HomePage() {
  const [settings, products, services, gallery] = await Promise.all([
    getWebsiteSettings(),
    getPublishedProducts(),
    getPublishedServices(),
    getPublishedGallery(6),
  ]);

  const featuredProducts = products.filter((p) => p.featured);
  const showcasedProducts = (
    featuredProducts.length > 0 ? featuredProducts : products
  ).slice(0, 6);

  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";
  const whatsappHref = buildWhatsAppUrl(settings.company.whatsappInternational);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.company.name,
    description: settings.seo.metaDescription,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    telephone: settings.company.phones.map((p) => p.number),
    email: settings.company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.company.primaryAddress,
      addressCountry: "LK",
    },
    sameAs: settings.company.facebookUrl ? [settings.company.facebookUrl] : [],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-brand-dark text-white">
        <div className="absolute inset-0">
          <img
            src={
              settings.homepage.heroImage ||
              "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"
            }
            alt={`${settings.company.name} Industrial Coir Dust Machinery`}
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-forest/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/40 bg-brand-forest/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-light">
              <Cog className="h-3.5 w-3.5 text-brand-primary" />
              {settings.homepage.heroBadge}
            </div>

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {settings.homepage.heroHeading}
            </h1>

            <p className="mt-4 font-heading text-lg font-semibold text-brand-light sm:text-xl">
              {settings.homepage.heroSubtitle}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              {settings.homepage.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-light sm:px-6 sm:py-3.5"
              >
                {settings.homepage.heroPrimaryCtaText}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-brand-dark sm:px-6 sm:py-3.5"
              >
                {settings.homepage.heroSecondaryCtaText}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT COMPANY PREVIEW */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-brand-light bg-brand-tint shadow-soft">
            <img
              src={
                settings.homepage.aboutImage ||
                "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp"
              }
              alt={`${settings.company.name} Machinery Manufacturing Workshop`}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              {settings.homepage.aboutBadge}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {settings.homepage.aboutHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {settings.homepage.aboutDescription}
            </p>

            <ul className="mt-6 space-y-3">
              {settings.homepage.aboutHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                  <span className="text-sm font-medium text-ink-main">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-dark px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-forest"
              >
                Read More
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/30 bg-brand-tint px-5 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-light"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT SHOWCASE */}
      {settings.homepage.showProductsSection ? (
        <section className="bg-brand-tint py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                  {settings.homepage.productsBadge}
                </span>
                <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                  {settings.homepage.productsHeading}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                  {settings.homepage.productsSubheading}
                </p>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-dark/20 bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark shadow-sm transition-colors hover:bg-brand-light"
              >
                View All Machinery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {showcasedProducts.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
                {showcasedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    whatsappInternational={settings.company.whatsappInternational}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-dashed border-brand-primary/40 bg-white p-10 text-center">
                <Cog className="mx-auto h-10 w-10 text-brand-primary" />
                <h3 className="mt-3 font-heading text-lg font-bold text-brand-dark">
                  Machinery Catalog Updating
                </h3>
                <p className="mx-auto mt-1 max-w-md text-sm text-ink-secondary">
                  Products are loaded dynamically from the company database. Contact us directly or request a custom machinery quotation.
                </p>
                <div className="mt-5 flex justify-center gap-3">
                  <Link
                    href="/quote"
                    className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
                  >
                    Request a Quote
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      ) : null}

      {/* 4. SERVICES SECTION */}
      {settings.homepage.showServicesSection ? (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                  {settings.homepage.servicesBadge}
                </span>
                <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                  {settings.homepage.servicesHeading}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                  {settings.homepage.servicesSubheading}
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-dark/20 bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-tint"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {services.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-3">
                {services.slice(0, 6).map((service, index) => {
                  const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length]!;
                  return (
                    <div
                      key={service.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition-all hover:border-brand-primary/40 hover:shadow-soft"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-tint sm:h-44 sm:aspect-auto">
                        <img
                          src={service.image || "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"}
                          alt={service.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-lg bg-brand-dark text-white shadow sm:bottom-3 sm:left-3 sm:h-10 sm:w-10 sm:rounded-xl">
                          <Icon className="h-4 w-4 text-brand-light sm:h-5 sm:w-5" />
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col p-3 sm:p-5">
                        <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-brand-primary sm:text-xs">
                          {service.category}
                        </span>
                        <h3 className="mt-1 font-heading text-sm font-bold leading-snug text-brand-dark sm:text-lg">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-secondary sm:mt-2 sm:line-clamp-3 sm:text-sm">
                          {service.shortDescription}
                        </p>
                        <Link
                          href="/services"
                          className="mt-3 inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-brand-secondary hover:text-brand-primary sm:mt-4 sm:gap-1.5 sm:text-sm"
                        >
                          Learn More
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-dashed border-surface-border bg-brand-tint p-8 text-center text-sm text-ink-secondary">
                Engineering services will appear here once published in the Admin Dashboard.
              </div>
            )}
          </div>
        </section>
      ) : null}

      {/* 5. WHY CHOOSE MITHURU ENGINEERS */}
      {settings.homepage.showWhyChooseSection ? (
        <section className="bg-brand-tint py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                {settings.homepage.whyChooseBadge}
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {settings.homepage.whyChooseHeading}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {settings.homepage.whyChoosePoints.map((point, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-brand-light bg-white p-6 shadow-card transition-all hover:border-brand-primary/40 hover:shadow-soft"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                    <ShieldCheck className="h-5 w-5 text-brand-primary" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-dark">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 6. GALLERY PREVIEW */}
      {settings.homepage.showGallerySection ? (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                  {settings.homepage.galleryBadge}
                </span>
                <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                  {settings.homepage.galleryHeading}
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-forest"
              >
                View All Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {gallery.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3">
                {gallery.map((item) => (
                  <Link
                    key={item.id}
                    href="/gallery"
                    className="group relative overflow-hidden rounded-2xl border border-surface-border bg-brand-tint shadow-card"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="border-t border-surface-border bg-white p-2.5 sm:p-4">
                      <span className="block truncate text-[10px] font-semibold uppercase tracking-wider text-brand-primary sm:text-xs">
                        {item.category}
                      </span>
                      <h3 className="mt-0.5 line-clamp-2 font-heading text-xs font-bold leading-snug text-brand-dark sm:mt-1 sm:text-base">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-dashed border-surface-border bg-brand-tint p-8 text-center text-sm text-ink-secondary">
                Gallery images managed via the Admin Dashboard will appear here.
              </div>
            )}
          </div>
        </section>
      ) : null}

      {/* 7. CALL TO ACTION SECTION */}
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {settings.homepage.ctaHeading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-light/90">
            {settings.homepage.ctaDescription}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildTelHref(primaryPhone)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-brand-dark shadow transition-colors hover:bg-brand-light"
            >
              <Phone className="h-4 w-4 text-brand-primary" />
              Call Now ({primaryPhone})
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow transition-colors hover:bg-brand-secondary"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-brand-forest px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-dark"
            >
              <FileText className="h-4 w-4" />
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
