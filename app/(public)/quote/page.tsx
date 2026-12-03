import type { Metadata } from "next";
import { Phone, ShieldCheck } from "lucide-react";
import { QuotationFormClient } from "@/components/quote/QuotationFormClient";
import {
  getPublishedProducts,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";
import { buildTelHref } from "@/lib/utils/whatsapp";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Request a Quotation",
  description:
    "Request an official machinery quotation from Mithuru Engineers for grow bag machines, 5kg bale presses, coir dust brick & cube machines, cube drills, or hydraulic presses.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const [{ product }, products, settings] = await Promise.all([
    searchParams,
    getPublishedProducts(),
    getWebsiteSettings(),
  ]);

  const primaryPhone = settings.company.phones[0]?.number || "076 333 3191";

  return (
    <div>
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
            Quotation System
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            Request a Machinery Quotation
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-light/90 sm:text-lg">
            Receive a personalized machinery quotation directly from our manufacturing team in Narammala, Sri Lanka.
          </p>
        </div>
      </section>

      <section className="bg-brand-tint py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <QuotationFormClient
                products={products}
                preselectedProductId={product ?? ""}
                whatsappInternational={settings.company.whatsappInternational}
                primaryPhone={primaryPhone}
              />
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-brand-light bg-white p-6 shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                  <ShieldCheck className="h-6 w-6 text-brand-primary" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-brand-dark">
                  Direct Factory Quotations
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  All quotation requests go directly to Indika and Chinthana at Mithuru Engineers. Every request receives a unique reference number for easy follow-up.
                </p>

                <div className="mt-5 border-t border-surface-border pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                    Speak With Us Directly
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm">
                    {settings.company.phones.map((p, idx) => (
                      <li key={`${p.number}-${idx}`}>
                        <a
                          href={buildTelHref(p.number)}
                          className="inline-flex items-center gap-2 font-semibold text-brand-dark hover:text-brand-primary"
                        >
                          <Phone className="h-3.5 w-3.5 text-brand-primary" />
                          {p.number} – {p.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
