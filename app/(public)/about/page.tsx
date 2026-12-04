import type { Metadata } from "next";
import { AboutCapabilitiesAndVisit } from "@/components/about/AboutCapabilitiesAndVisit";
import { AboutStorySection } from "@/components/about/AboutStorySection";
import { AboutValuesTimelineTeam } from "@/components/about/AboutValuesTimelineTeam";
import {
  getPublishedJourneyMilestones,
  getPublishedProducts,
  getWebsiteSettings,
} from "@/lib/firebase/firestore-server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  return {
    title: settings.aboutPage.heroTitle,
    description: settings.aboutPage.heroSubtitle,
  };
}

export default async function AboutPage() {
  const [settings, products, journeyMilestones] = await Promise.all([
    getWebsiteSettings(),
    getPublishedProducts(),
    getPublishedJourneyMilestones(),
  ]);

  const { aboutPage, company } = settings;

  return (
    <div>
      {/* Top Banner */}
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

      <AboutStorySection aboutPage={aboutPage} company={company} />

      <AboutValuesTimelineTeam
        aboutPage={aboutPage}
        journeyMilestones={journeyMilestones}
        company={company}
      />

      <AboutCapabilitiesAndVisit
        aboutPage={aboutPage}
        company={company}
        products={products}
      />
    </div>
  );
}
