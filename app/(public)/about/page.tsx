import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Factory,
  Target,
  Wrench,
} from "lucide-react";
import { getWebsiteSettings } from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: settings.aboutPage.heroTitle,
    description: settings.aboutPage.heroSubtitle,
  };
}

export default async function AboutPage() {
  const settings = await getWebsiteSettings();
  const { aboutPage } = settings;

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-brand-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-brand-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-light">
            {aboutPage.heroBadge}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
            {aboutPage.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-brand-light/90 sm:text-lg">
            {aboutPage.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Introduction & Workshop Image */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-brand-dark sm:text-3xl">
              {aboutPage.introHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {aboutPage.introduction}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {aboutPage.description}
            </p>

            <div className="mt-6 rounded-xl border border-brand-light bg-brand-tint p-5">
              <div className="flex items-center gap-2 font-heading text-sm font-bold text-brand-dark">
                <Factory className="h-5 w-5 text-brand-primary" />
                Workshop Location
              </div>
              <p className="mt-1 text-sm text-ink-main">
                {settings.company.primaryAddress}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-brand-light bg-brand-tint shadow-soft">
            <img
              src={
                aboutPage.workshopImage ||
                "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp"
              }
              alt={`${settings.company.name} Fabrication and Hydraulic Workshop`}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Manufacturing Capabilities & Engineering Services */}
      <section className="bg-brand-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-light bg-white p-8 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                <Factory className="h-6 w-6 text-brand-primary" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-brand-dark">
                {aboutPage.capabilitiesHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {aboutPage.coirIndustrySolutions}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {aboutPage.manufacturingCapabilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span className="text-sm font-medium text-ink-main">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-light bg-white p-8 shadow-card">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light text-brand-dark">
                <Wrench className="h-6 w-6 text-brand-primary" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-brand-dark">
                {aboutPage.engineeringHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {aboutPage.engineeringServicesOverview}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary"
                >
                  View Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-dark/20 bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark hover:bg-brand-tint"
                >
                  Browse Machinery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-light bg-brand-tint p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-dark text-white">
                  <Target className="h-5 w-5 text-brand-light" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-brand-dark">
                  {aboutPage.missionHeading}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink-main">
                {aboutPage.mission}
              </p>
            </div>

            <div className="rounded-2xl border border-brand-light bg-brand-tint p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-white">
                  <Compass className="h-5 w-5 text-white" />
                </div>
                <h2 className="font-heading text-2xl font-bold text-brand-dark">
                  {aboutPage.visionHeading}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-ink-main">
                {aboutPage.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-brand-dark py-14 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-extrabold">
              {aboutPage.ctaHeading}
            </h2>
            <p className="mt-1 text-sm text-brand-light/90">
              {aboutPage.ctaDescription}
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Link
              href="/contact"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-dark hover:bg-brand-light"
            >
              Contact Us
            </Link>
            <Link
              href="/quote"
              className="rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-secondary"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
