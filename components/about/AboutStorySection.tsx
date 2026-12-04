import {
  CheckCircle2,
  Cog,
  Compass,
  Factory,
  Hammer,
  Target,
  Wrench,
} from "lucide-react";
import type { WebsiteSettings } from "@/types";

interface AboutStorySectionProps {
  aboutPage: WebsiteSettings["aboutPage"];
  company: WebsiteSettings["company"];
}

export function AboutStorySection({
  aboutPage,
  company,
}: AboutStorySectionProps) {
  const storyParagraphs = aboutPage.storyContent
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const photos = (
    aboutPage.storyImages && aboutPage.storyImages.length > 0
      ? aboutPage.storyImages
      : [
          aboutPage.workshopImage ||
            "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
          "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
        ]
  ).slice(0, 4);

  return (
    <>
      {/* 1. WHERE IT STARTED – OUR STORY */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Story Column */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                <Cog className="h-3.5 w-3.5 text-brand-primary" />
                {aboutPage.storyBadge}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-brand-dark sm:text-4xl">
                {aboutPage.storyHeading}
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5">
                {aboutPage.storyHighlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary" />
                    <span className="text-sm font-semibold text-ink-main">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Highlight Card + Machinery Photos */}
            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-3xl bg-gradient-to-br from-brand-dark via-brand-forest to-brand-secondary p-6 text-white shadow-soft sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                    <Factory className="h-6 w-6 text-brand-light" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-extrabold text-white">
                      {company.name}
                    </h3>
                    <p className="text-xs font-medium text-brand-light/90">
                      Established in 2017 · Narammala, Sri Lanka
                    </p>
                  </div>
                </div>

                <p className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm leading-relaxed text-white/95">
                  &ldquo;{aboutPage.mission}&rdquo;
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs font-semibold">
                  <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5">
                    <Factory className="h-4 w-4 shrink-0 text-brand-light" />
                    <span>Established 2017</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5">
                    <Cog className="h-4 w-4 shrink-0 text-brand-light" />
                    <span>Coir &amp; Fibre Machines</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5">
                    <Hammer className="h-4 w-4 shrink-0 text-brand-light" />
                    <span>Hydraulic Pressing</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5">
                    <Wrench className="h-4 w-4 shrink-0 text-brand-light" />
                    <span>Machinery Repair</span>
                  </div>
                </div>
              </div>

              {/* Side-by-side Workshop & Machinery Photos (2 columns on mobile & desktop) */}
              <div className="grid grid-cols-2 gap-3">
                {photos.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="group overflow-hidden rounded-2xl border border-brand-light bg-brand-tint shadow-card"
                  >
                    <img
                      src={src}
                      alt={`${company.name} Workshop & Industrial Machinery ${idx + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY PROFILE – WHO WE ARE & MISSION / VISION */}
      <section className="border-y border-surface-border bg-brand-tint py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-brand-light bg-white p-2 shadow-card lg:col-span-5">
              <img
                src={
                  aboutPage.workshopImage ||
                  "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp"
                }
                alt={`${company.name} Manufacturing Workshop`}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
                Company Profile
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                {aboutPage.introHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {aboutPage.introduction}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {aboutPage.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-brand-light bg-white p-5 shadow-card">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-dark text-white">
                      <Target className="h-4 w-4 text-brand-light" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-brand-dark">
                      {aboutPage.missionHeading}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {aboutPage.mission}
                  </p>
                </div>

                <div className="rounded-2xl border border-brand-light bg-white p-5 shadow-card">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white">
                      <Compass className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-brand-dark">
                      {aboutPage.visionHeading}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {aboutPage.vision}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
