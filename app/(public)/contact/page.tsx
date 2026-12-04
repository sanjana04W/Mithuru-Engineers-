import type { Metadata } from "next";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: settings.contactPage.heroTitle,
    description: settings.contactPage.heroSubtitle,
  };
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const [{ subject }, settings] = await Promise.all([
    searchParams,
    getWebsiteSettings(),
  ]);

  const encodedAddress = encodeURIComponent(settings.company.primaryAddress);
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const whatsappHref = buildWhatsAppUrl(settings.company.whatsappInternational);

  return (
    <div>
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
            {settings.contactPage.heroBadge}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            {settings.contactPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-light/90 sm:text-lg">
            {settings.contactPage.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="bg-brand-tint py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-7">
                <h2 className="font-heading text-xl font-extrabold text-brand-dark">
                  Direct Contact Information
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                      <Phone className="h-5 w-5 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-brand-dark">
                        Phone Numbers
                      </h3>
                      <ul className="mt-1.5 space-y-1.5 text-sm text-ink-main">
                        {settings.company.phones.map((phone, idx) => (
                          <li key={`${phone.number}-${idx}`}>
                            <a
                              href={buildTelHref(phone.number)}
                              className="font-medium hover:text-brand-primary transition-colors"
                            >
                              {phone.number} – {phone.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                      <Mail className="h-5 w-5 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-brand-dark">
                        Email Address
                      </h3>
                      <a
                        href={`mailto:${settings.company.email}`}
                        className="mt-1 block break-all text-sm font-medium text-ink-main hover:text-brand-primary"
                      >
                        {settings.company.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                      <MapPin className="h-5 w-5 text-brand-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-brand-dark">
                        Workshop Address
                      </h3>
                      <p className="mt-1 text-sm text-ink-main">
                        {settings.company.primaryAddress}
                      </p>
                      {settings.company.secondaryAddress ? (
                        <p className="mt-1 text-xs text-ink-secondary">
                          Secondary listing: {settings.company.secondaryAddress}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-surface-border pt-5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-secondary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  {settings.company.facebookUrl ? (
                    <a
                      href={settings.company.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-dark/20 bg-white px-4 py-3 text-sm font-semibold text-brand-dark hover:bg-brand-tint"
                    >
                      Facebook
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Google Maps Section */}
              <div className="overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card">
                <div className="flex items-center justify-between border-b border-surface-border px-5 py-3.5">
                  <span className="font-heading text-sm font-bold text-brand-dark">
                    Location Map
                  </span>
                  <a
                    href={googleMapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="aspect-[16/10] w-full bg-brand-tint">
                  <iframe
                    title="Mithuru Engineers Location Map"
                    src={googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactFormClient
                defaultSubject={subject ?? ""}
                whatsappNumber={settings.company.whatsappNumber}
                whatsappInternational={settings.company.whatsappInternational}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
