import {
  Award,
  Cog,
  Handshake,
  ShieldCheck,
  User,
  Users,
  Wrench,
} from "lucide-react";
import { OurJourneyTimeline } from "@/components/about/OurJourneyTimeline";
import type { JourneyMilestone, WebsiteSettings } from "@/types";

const VALUE_ICONS = [Wrench, Award, ShieldCheck, Handshake];

export function AboutValuesTimelineTeam({
  aboutPage,
  journeyMilestones,
  company,
}: {
  aboutPage: WebsiteSettings["aboutPage"];
  journeyMilestones: JourneyMilestone[];
  company: WebsiteSettings["company"];
}) {
  return (
    <>
      {/* 3. WHAT WE STAND FOR – OUR CORE VALUES */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" />
              {aboutPage.valuesBadge}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {aboutPage.valuesHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutPage.coreValues.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length]!;
              return (
                <div
                  key={`${val.title}-${idx}`}
                  className="group flex flex-col rounded-2xl border border-surface-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-heading text-sm font-extrabold text-brand-primary/70">
                      {val.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-brand-dark">
                    {val.number}. {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OUR JOURNEY – HOW WE GREW */}
      <OurJourneyTimeline
        badge={aboutPage.historyBadge}
        heading={aboutPage.historyHeading}
        description={aboutPage.historyDescription}
        milestones={journeyMilestones}
        companyName={company.name}
        logoUrl={company.logoUrl}
      />

      {/* 5. MEET OUR TEAM */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-dark">
              <Users className="h-3.5 w-3.5 text-brand-primary" />
              {aboutPage.teamBadge}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              {aboutPage.teamHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {aboutPage.teamSubheading}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {aboutPage.teamMembers.map((member, idx) => (
              <article
                key={`${member.name}-${idx}`}
                className="group flex flex-col items-center rounded-2xl border border-surface-border bg-white p-7 text-center shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft"
              >
                {/* Portrait or Editable Placeholder */}
                <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-brand-light bg-white ring-2 ring-brand-primary/20 shadow-sm">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-brand-primary">
                      <User className="h-10 w-10" />
                    </div>
                  )}
                </div>

                <h3 className="mt-5 font-heading text-xl font-extrabold text-brand-dark">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                  {member.role}
                </p>

                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold text-brand-dark">
                  <Cog className="h-3.5 w-3.5 text-brand-primary" />
                  {member.experience}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
