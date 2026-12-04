import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Factory,
  FileText,
  Gauge,
  Wrench,
} from "lucide-react";
import type { Product, WebsiteSettings } from "@/types";

const WHY_CHOOSE_ICONS = [Factory, Cog, Wrench, Gauge];

interface ServicesEngineeringSectionsProps {
  servicesPage: WebsiteSettings["servicesPage"];
  products: Product[];
}

export function ServicesEngineeringSections({
  servicesPage,
  products,
}: ServicesEngineeringSectionsProps) {
  const showcasedProducts = products.slice(0, 6);
  const repairPhotos = (
    servicesPage.repairImages && servicesPage.repairImages.length > 0
      ? servicesPage.repairImages
      : [
          "/images/Gallery/471161144_608070201665538_5727813952400734633_n.jpg",
          "/images/Gallery/471763599_608070671665491_2148759484699596508_n.jpg",
        ]
  ).slice(0, 2);

  const hydraulicPhotos = (
    servicesPage.hydraulicImages && servicesPage.hydraulicImages.length > 0
      ? servicesPage.hydraulicImages
      : [
          "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
          "/images/Gallery/472185349_608070284998863_7600729094417946950_n.jpg",
        ]
  ).slice(0, 2);

  return (
    <>
      {/* 3. MACHINERY REPAIR SERVICES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                <Wrench className="h-3.5 w-3.5 text-brand-primary" />
                {servicesPage.repairBadge}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {servicesPage.repairHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {servicesPage.repairDescription}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {servicesPage.repairHighlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-brand-light bg-brand-tint/60 p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span className="text-sm font-semibold text-brand-dark">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href="#service-inquiry"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-secondary"
                >
                  Request Repair Service
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
              {repairPhotos.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="group overflow-hidden rounded-2xl border border-brand-light bg-brand-tint shadow-card"
                >
                  <img
                    src={src}
                    alt={`Industrial Machinery Repair ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. HYDRAULIC ENGINEERING WORKS */}
      <section className="border-y border-surface-border bg-brand-tint/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 grid grid-cols-2 gap-3 sm:gap-4 lg:order-1 lg:col-span-6">
              {hydraulicPhotos.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="group overflow-hidden rounded-2xl border border-brand-light bg-white p-1.5 shadow-card"
                >
                  <img
                    src={src}
                    alt={`Hydraulic Engineering Works ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                <Gauge className="h-3.5 w-3.5 text-brand-primary" />
                {servicesPage.hydraulicBadge}
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {servicesPage.hydraulicHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {servicesPage.hydraulicDescription}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {servicesPage.hydraulicItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-brand-light bg-white p-3.5 shadow-card"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span className="text-sm font-semibold text-brand-dark">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href="#service-inquiry"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-brand-dark px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-forest"
                >
                  Contact Us for Hydraulic Works
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR MACHINERY MANUFACTURING CAPABILITIES (DYNAMIC FROM FIRESTORE PRODUCTS) */}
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
                  <Link
                    href={`/products/${product.slug}`}
                    className="block aspect-[4/3] w-full overflow-hidden bg-brand-tint"
                  >
                    <img
                      src={product.mainImage}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <h3 className="font-heading text-sm font-bold leading-snug text-brand-dark sm:text-lg">
                      <Link
                        href={`/products/${product.slug}`}
                        className="hover:text-brand-primary"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-secondary sm:mt-2 sm:line-clamp-3 sm:text-sm">
                      {product.shortDescription}
                    </p>
                    <div className="mt-3 flex flex-col gap-1.5 border-t border-surface-border pt-3 sm:mt-4 sm:flex-row sm:items-center sm:gap-2 sm:pt-4">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-brand-primary/30 bg-brand-tint px-3 py-2 text-[11px] font-semibold text-brand-dark transition-colors hover:bg-brand-light sm:text-xs"
                      >
                        View Details
                        <ArrowRight className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                      </Link>
                      <Link
                        href={`/quote?product=${encodeURIComponent(product.id)}`}
                        className="inline-flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-brand-primary px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-brand-secondary sm:text-xs"
                      >
                        <FileText className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                        Request a Quote
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-surface-border bg-brand-tint p-8 text-center text-sm text-ink-secondary">
              Machinery products managed from the Admin Portal will appear here.
            </div>
          )}
        </div>
      </section>

      {/* 6. WHY CHOOSE MITHURU ENGINEERS? */}
      <section className="border-t border-surface-border bg-brand-tint py-16 sm:py-20">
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
                  className="group rounded-2xl border border-brand-light bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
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

      {/* 7. OUR SERVICE PROCESS (HORIZONTAL ON DESKTOP, VERTICAL ON MOBILE) */}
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

          <div className="relative mt-12">
            {/* Desktop Horizontal Connector */}
            <div
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 bg-brand-light lg:block"
              aria-hidden="true"
            />
            {/* Mobile Vertical Connector */}
            <div
              className="pointer-events-none absolute bottom-10 left-6 top-6 w-0.5 bg-brand-light lg:hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
              {servicesPage.processSteps.map((item, idx) => (
                <div
                  key={`${item.step}-${idx}`}
                  className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:text-center"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-brand-dark font-heading text-sm font-extrabold text-white shadow-md">
                    {item.step}
                  </div>
                  <div className="flex-1 rounded-2xl border border-surface-border bg-brand-tint/50 p-5 shadow-card lg:mt-4 lg:w-full">
                    <h3 className="font-heading text-base font-bold text-brand-dark sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
