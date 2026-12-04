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

export const metadata: Metadata = {
  title: "Our Engineering Services",
  description:
    "Industrial machinery manufacturing, coir dust & fibre machinery solutions, hydraulic pressing solutions, industrial machinery repair, hydraulic engineering works, and cube drilling machine manufacturing by Mithuru Engineers.",
};

const SERVICE_ICONS = [Factory, Cog, Gauge, Wrench, Hammer, Drill];

const MANUFACTURING_CAPABILITIES = [
  {
    title: "Grow Bag Manufacturing Machines",
    category: "Grow Bag Machines",
    image: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
    description:
      "Hydraulic compression presses engineered for producing uniform compressed coir dust grow bag slabs.",
  },
  {
    title: "5kg Bale Manufacturing Machines",
    category: "5kg Bale Machines",
    image: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
    description:
      "Heavy-duty baling presses built for compressing coir dust into consistent 5kg export-grade bales.",
  },
  {
    title: "Coir Dust Brick Manufacturing Machines",
    category: "Coir Dust Brick Machines",
    image: "/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp",
    description:
      "Precision hydraulic briquette presses designed for forming compact, uniform coir dust bricks.",
  },
  {
    title: "Coir Dust Cube Manufacturing Machines",
    category: "Coir Dust Cube Machines",
    image: "/images/machinery/4.%20Coir%20Dust%20Cube%20Manufacturing%20Machine.webp",
    description:
      "Compression machinery tailored for forming uniform coir dust cubes for horticulture and nurseries.",
  },
  {
    title: "Cube Drilling Machines",
    category: "Cube Drilling Machines",
    image: "/images/machinery/6.%20Cube%20Drilling%20Machine.webp",
    description:
      "Dedicated drilling units built for clean, consistent planting-hole drilling in compressed coir cubes.",
  },
  {
    title: "Hydraulic Pressing Machines",
    category: "Hydraulic Pressing Machines",
    image: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    description:
      "Versatile H-frame and custom hydraulic presses powered by reliable industrial hydraulic units.",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: "Industry-Focused Solutions",
    description:
      "Machinery and engineering work purpose-built for Sri Lanka's coir dust and fibre manufacturing plants.",
    icon: Cog,
  },
  {
    title: "Manufacturing Capabilities",
    description:
      "In-house structural steel fabrication, machining, welding, and complete hydraulic system assembly.",
    icon: Factory,
  },
  {
    title: "Engineering Support",
    description:
      "Practical troubleshooting, mechanical repairs, cylinder overhauls, and hydraulic maintenance support.",
    icon: Wrench,
  },
  {
    title: "Direct Communication",
    description:
      "Speak directly with Indika and Chinthana from technical consultation through build and commissioning.",
    icon: Users,
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Contact Our Team",
    description:
      "Reach us by phone, WhatsApp, or our online contact form to share your inquiry.",
  },
  {
    step: "02",
    title: "Discuss Your Requirements",
    description:
      "Tell us about your production process, machine type, or repair and hydraulic needs.",
  },
  {
    step: "03",
    title: "Discuss the Suitable Solution",
    description:
      "Review practical machinery configurations, hydraulic layouts, or repair options with our engineers.",
  },
  {
    step: "04",
    title: "Request a Quotation",
    description:
      "Receive a clear quotation tailored to your machine specifications and factory timeline.",
  },
];

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getPublishedServices(),
    getWebsiteSettings(),
  ]);

  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";
  const whatsappUrl = buildWhatsAppUrl(
    settings.company.whatsappInternational,
    undefined,
    "Hello Mithuru Engineers, I would like to discuss your engineering and machinery manufacturing services."
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-brand-dark py-20 text-white sm:py-24">
        <div className="absolute inset-0">
          <img
            src={
              settings.homepage.heroImage ||
              "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"
            }
            alt="Mithuru Engineers Industrial Machinery and Hydraulic Services"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-forest/75" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/40 bg-brand-forest/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-light">
              <Wrench className="h-3.5 w-3.5 text-brand-primary" />
              Industrial Engineering & Hydraulics
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Our Engineering Services
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-light/90 sm:text-lg">
              Mithuru Engineers delivers reliable industrial machinery manufacturing, coir dust and fibre processing equipment, hydraulic pressing solutions, machinery repairs, and complete hydraulic engineering works in Sri Lanka.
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

      {/* 2. CORE ENGINEERING SERVICES (6 SERVICE CARDS) */}
      <section className="bg-brand-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              What We Do
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Core Engineering Services
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              Practical manufacturing, hydraulic engineering, and maintenance services tailored for industrial operations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length]!;
              const serviceWhatsApp = buildWhatsAppUrl(
                settings.company.whatsappInternational,
                undefined,
                `Hello Mithuru Engineers, I would like to inquire about your ${service.title} service.`
              );

              return (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-tint">
                    <img
                      src={
                        service.image ||
                        "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp"
                      }
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-dark text-white shadow">
                      <Icon className="h-5 w-5 text-brand-light" />
                    </div>
                    <span className="absolute right-3 top-3 rounded-full bg-brand-dark/90 px-3 py-1 text-[11px] font-semibold text-white">
                      {service.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-bold text-brand-dark">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
                      {service.description}
                    </p>

                    {service.highlights && service.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-1.5 border-t border-surface-border pt-4">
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

                    <div className="mt-5 flex items-center gap-2 border-t border-surface-border pt-4">
                      <Link
                        href={`/contact?subject=${encodeURIComponent(service.title)}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-secondary"
                      >
                        Inquire Now
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={serviceWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp about ${service.title}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-primary/30 bg-brand-tint px-3.5 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-light"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-brand-primary" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MACHINERY MANUFACTURING CAPABILITIES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                In-House Production
              </span>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                Machinery Manufacturing Capabilities
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                We design, fabricate, and assemble specialized industrial machinery for every stage of coir dust compression and hydraulic pressing.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-dark/20 bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-tint"
            >
              Browse Full Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MANUFACTURING_CAPABILITIES.map((cap) => (
              <Link
                key={cap.title}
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
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-lg font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                    {cap.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {cap.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary">
                    Explore Machines
                    <ArrowRight className="h-3.5 w-3.5" />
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
              Engineering Trust
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Why Choose Mithuru Engineers
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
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
              Simple Process
            </span>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              How to Get Our Services
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
              Four straightforward steps from your first call or inquiry to receiving a tailored engineering solution.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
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
            Need Machinery Manufacturing or Hydraulic Repair?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-brand-light/90">
            Speak directly with our Narammala workshop team today to discuss your requirements or schedule a machinery consultation.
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
