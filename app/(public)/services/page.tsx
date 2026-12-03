import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  FileText,
  MessageCircle,
  Phone,
  Wrench,
} from "lucide-react";
import {
  getPublishedServices,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "Industrial machinery manufacturing, coir dust & fibre machinery solutions, hydraulic pressing solutions, machinery repair, maintenance, and all kinds of hydraulic works.",
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getPublishedServices(),
    getWebsiteSettings(),
  ]);

  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";

  return (
    <div>
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
            Engineering Capabilities
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            Our Engineering Services
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-light/90 sm:text-lg">
            Complete machinery manufacturing, coir processing engineering, industrial repairs, and hydraulic works in Narammala, Sri Lanka.
          </p>
        </div>
      </section>

      <section className="bg-brand-tint py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {services.length > 0 ? (
            <div className="space-y-8">
              {services.map((service, idx) => {
                const whatsappHref = buildWhatsAppUrl(
                  settings.company.whatsappInternational,
                  undefined,
                  `Hello Mithuru Engineers, I would like to inquire about your ${service.title} service.`
                );

                return (
                  <article
                    key={service.id}
                    className="grid grid-cols-1 overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card lg:grid-cols-12"
                  >
                    <div
                      className={`relative aspect-[16/10] bg-brand-tint lg:col-span-5 lg:aspect-auto ${
                        idx % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <img
                        src={service.image || "/images/machinery/about-workshop.svg"}
                        alt={service.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <span className="inline-block rounded-full bg-brand-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                          {service.category}
                        </span>
                        <h2 className="mt-3 font-heading text-2xl font-extrabold text-brand-dark">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base whitespace-pre-line">
                          {service.description}
                        </p>

                        {service.highlights && service.highlights.length > 0 ? (
                          <div className="mt-5 rounded-xl border border-brand-light bg-brand-tint/60 p-4">
                            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-brand-dark">
                              What This Covers
                            </h3>
                            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {service.highlights.map((item, hIdx) => (
                                <li
                                  key={hIdx}
                                  className="flex items-start gap-2 text-sm text-ink-main"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3 border-t border-surface-border pt-5">
                        <Link
                          href={`/contact?subject=${encodeURIComponent(service.title)}`}
                          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary"
                        >
                          <FileText className="h-4 w-4" />
                          Inquire About This Service
                        </Link>
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/30 bg-brand-tint px-5 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand-light"
                        >
                          <MessageCircle className="h-4 w-4 text-brand-primary" />
                          WhatsApp
                        </a>
                        <a
                          href={buildTelHref(primaryPhone)}
                          className="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm font-semibold text-brand-dark hover:bg-brand-tint"
                        >
                          <Phone className="h-4 w-4 text-brand-primary" />
                          Call
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-brand-primary/40 bg-white p-12 text-center">
              <Wrench className="mx-auto h-10 w-10 text-brand-primary" />
              <h2 className="mt-3 font-heading text-xl font-bold text-brand-dark">
                Engineering Services
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
                Service details are managed dynamically through the Admin Dashboard. Contact our team directly for machinery manufacturing, repair, and hydraulic engineering works.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary"
              >
                Contact Us
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
