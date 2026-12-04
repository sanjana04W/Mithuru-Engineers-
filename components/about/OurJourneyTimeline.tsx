"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  CalendarClock,
  CheckCircle2,
  Clock,
  Cog,
  Globe,
  MapPin,
  MonitorSmartphone,
  Ship,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { JourneyMilestone } from "@/types";

interface OurJourneyTimelineProps {
  badge: string;
  heading: string;
  description: string;
  milestones: JourneyMilestone[];
  companyName: string;
  logoUrl?: string;
}

const COLLAGE_MACHINERY_IMAGES = [
  {
    src: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
    alt: "Grow Bag Manufacturing Machine",
  },
  {
    src: "/images/machinery/2.%205kg%20Bale%20Manufacturing%20Machine.webp",
    alt: "5kg Bale Manufacturing Machine",
  },
  {
    src: "/images/machinery/3.%20Coir%20Dust%20Brick%20Manufacturing%20Machine.webp",
    alt: "Coir Dust Brick Manufacturing Machine",
  },
  {
    src: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
    alt: "Hydraulic Pressing Machine",
  },
];

function getVisualType(
  milestone: JourneyMilestone
): NonNullable<JourneyMilestone["visualType"]> {
  if (milestone.isUpcoming || milestone.visualType === "anniversary") {
    return "anniversary";
  }
  if (milestone.visualType) return milestone.visualType;
  if (milestone.year.includes("2026")) return "digital";
  if (milestone.year.includes("2025")) return "export-second";
  if (milestone.year.includes("2024")) return "export-first";
  if (milestone.year.includes("2021")) return "installation";
  return "machinery";
}

function getMilestoneIcon(type: ReturnType<typeof getVisualType>) {
  switch (type) {
    case "installation":
      return Wrench;
    case "export-first":
      return Ship;
    case "export-second":
      return Globe;
    case "digital":
      return MonitorSmartphone;
    case "anniversary":
      return Award;
    case "machinery":
    default:
      return Cog;
  }
}

function ExportRouteMapIllustration() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-brand-primary/20 bg-gradient-to-br from-[#F0FDF4] via-white to-[#DCFCE7]/60 p-3">
      <div className="flex items-center justify-between text-[11px] font-bold text-brand-dark">
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5 text-brand-primary" />
          Sri Lanka → Indonesia
        </span>
        <span className="rounded-full bg-brand-primary px-2 py-0.5 text-[10px] font-bold text-white">
          Export Route
        </span>
      </div>

      {/* Stylized Vector World Region Map: Indian Ocean Corridor */}
      <svg
        viewBox="0 0 360 110"
        className="mt-2 h-20 w-full"
        role="img"
        aria-label="Export route from Sri Lanka to Indonesia highlighted on map"
      >
        <defs>
          <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DCFCE7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F0FDF4" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="356"
          height="106"
          rx="10"
          fill="url(#seaGrad)"
          stroke="#BBF7D0"
        />

        {/* Subtle Grid Lines */}
        <line x1="0" y1="55" x2="360" y2="55" stroke="#16A34A" strokeOpacity="0.12" strokeDasharray="3 3" />
        <line x1="180" y1="0" x2="180" y2="110" stroke="#16A34A" strokeOpacity="0.12" strokeDasharray="3 3" />

        {/* South Asia / India & Sri Lanka stylized landmasses */}
        <path
          d="M45 14 L82 14 L92 32 L78 55 L64 62 L52 44 Z"
          fill="#86EFAC"
          fillOpacity="0.55"
          stroke="#15803D"
          strokeWidth="1"
        />
        <ellipse
          cx="78"
          cy="66"
          rx="6"
          ry="8"
          fill="#14532D"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />

        {/* Southeast Asia / Indonesia Archipelago stylized highlight */}
        <path
          d="M175 18 L210 18 L220 42 L202 58 L184 52 Z"
          fill="#86EFAC"
          fillOpacity="0.45"
          stroke="#15803D"
          strokeWidth="1"
        />
        <g fill="#16A34A" stroke="#14532D" strokeWidth="1.2">
          <path d="M185 68 L218 76 L212 85 L182 77 Z" />
          <path d="M222 83 L264 85 L264 93 L222 91 Z" />
          <path d="M236 62 L268 58 L272 74 L240 78 Z" />
          <path d="M282 70 L312 66 L318 82 L286 84 Z" />
        </g>

        {/* Export Arc */}
        <path
          d="M 85 66 Q 155 26 232 82"
          fill="none"
          stroke="#14532D"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />
        <circle cx="78" cy="66" r="10" fill="#16A34A" fillOpacity="0.18" />
        <circle cx="240" cy="82" r="12" fill="#16A34A" fillOpacity="0.22" />
        <circle cx="240" cy="82" r="5" fill="#14532D" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Labels */}
        <text x="42" y="88" fontSize="10" fontWeight="700" fill="#14532D">
          Sri Lanka
        </text>
        <text x="230" y="102" fontSize="10" fontWeight="800" fill="#14532D">
          Indonesia
        </text>
      </svg>
    </div>
  );
}

function MilestoneVisual({
  milestone,
  companyName,
  logoUrl,
}: {
  milestone: JourneyMilestone;
  companyName: string;
  logoUrl?: string;
}) {
  const visualType = getVisualType(milestone);
  const resolvedLogo = logoUrl || "/images/logo/mithuru-logo.jpg";

  if (visualType === "digital") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-brand-primary/25 bg-gradient-to-br from-brand-dark via-brand-forest to-[#0f3d21] p-4 text-white shadow-card sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-light">
            <MonitorSmartphone className="h-3.5 w-3.5" />
            Official Company Website
          </span>
          <span className="font-heading text-xl font-extrabold text-brand-light">
            {milestone.year}
          </span>
        </div>

        {/* Desktop + Mobile Presentation Mockup */}
        <div className="relative pb-4 pr-3 sm:pr-6">
          {/* Desktop Browser Frame */}
          <div className="overflow-hidden rounded-xl border border-white/20 bg-white text-ink-main shadow-xl">
            <div className="flex items-center justify-between border-b border-surface-border bg-brand-tint px-3 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-brand-primary" />
              </div>
              <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-brand-dark">
                mithuruengineers.lk
              </span>
            </div>
            <div className="bg-gradient-to-r from-brand-dark to-brand-forest p-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-white p-1">
                  <img
                    src={resolvedLogo}
                    alt={`${companyName} Logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-heading text-xs font-extrabold leading-tight">
                    {companyName}
                  </p>
                  <p className="text-[10px] text-brand-light">
                    Coir Dust &amp; Fibre Machinery Manufacturing
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[9px] font-semibold">
                <div className="rounded bg-white/15 py-1">Products</div>
                <div className="rounded bg-white/15 py-1">Services</div>
                <div className="rounded bg-brand-primary py-1">Quotations</div>
              </div>
            </div>
          </div>

          {/* Overlapping Mobile Preview Frame */}
          <div className="absolute bottom-0 right-0 w-24 overflow-hidden rounded-xl border-2 border-brand-light bg-white p-1.5 text-center shadow-2xl sm:w-28">
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-gray-300" />
            <div className="rounded-lg bg-brand-dark p-2 text-white">
              <div className="mx-auto h-6 w-6 overflow-hidden rounded bg-white p-0.5">
                <img
                  src={resolvedLogo}
                  alt={`${companyName} Mobile Logo`}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-1 text-[8px] font-bold leading-tight text-brand-light">
                Mobile Ready
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === "anniversary") {
    return (
      <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400/70 bg-gradient-to-br from-[#14532D] via-[#15803D] to-[#14532D] p-4 text-white shadow-soft sm:p-5">
        {/* Decorative Gold Sparkles */}
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-300/20 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/60 bg-amber-400/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-200">
            <Sparkles className="h-3.5 w-3.5 motion-safe:animate-pulse" />
            Coming in 2027
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-amber-100">
            2017 – 2027
          </span>
        </div>

        {/* 10 Years Badge + Company Logo */}
        <div className="relative mt-4 flex items-center gap-3.5 rounded-xl border border-amber-300/40 bg-white/10 p-3 backdrop-blur-sm">
          <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-amber-300 bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-brand-dark shadow-md">
            <span className="font-heading text-xl font-black leading-none">10</span>
            <span className="text-[9px] font-extrabold uppercase tracking-wider">
              Years
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-sm font-extrabold text-amber-200">
              10 Years Anniversary – 2027
            </p>
            <p className="mt-0.5 text-xs text-white/90">
              Celebrating a decade of Sri Lankan industrial engineering since 2017.
            </p>
          </div>
          <div className="hidden h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white p-1 sm:block">
            <img
              src={resolvedLogo}
              alt={companyName}
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Industrial Machinery Collage */}
        <div className="relative mt-3.5 grid grid-cols-4 gap-2">
          {COLLAGE_MACHINERY_IMAGES.map((img) => (
            <div
              key={img.alt}
              className="aspect-square overflow-hidden rounded-lg border border-amber-200/40 bg-brand-dark/50"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="group/img space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-surface-border bg-brand-tint shadow-card">
        {milestone.image ? (
          <img
            src={milestone.image}
            alt={milestone.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-brand-tint text-brand-primary">
            <Cog className="h-12 w-12" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/15 to-transparent" />

        {/* Year Watermark & Location Overlay */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 font-heading text-xs font-extrabold text-brand-dark shadow-sm">
            {milestone.year}
          </span>
          {visualType === "export-first" || visualType === "export-second" ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              <Globe className="h-3 w-3" />
              Indonesia Export
            </span>
          ) : null}
        </div>

        {milestone.location ? (
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-semibold text-white">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-light" />
            <span className="truncate">{milestone.location}</span>
          </div>
        ) : null}
      </div>

      {visualType === "export-second" ? <ExportRouteMapIllustration /> : null}
    </div>
  );
}

function TimelineMilestoneRow({
  milestone,
  index,
  companyName,
  logoUrl,
}: {
  milestone: JourneyMilestone;
  index: number;
  companyName: string;
  logoUrl?: string;
}) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [inViewport, setInViewport] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInViewport(entry.isIntersecting);
          if (entry.isIntersecting) {
            setHasEntered(true);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visualType = getVisualType(milestone);
  const Icon = getMilestoneIcon(visualType);
  const isAnniversary = milestone.isUpcoming || visualType === "anniversary";
  const isEven = index % 2 === 0;

  const badgeText =
    milestone.milestoneLabel ||
    (isAnniversary
      ? `Coming in ${milestone.year}`
      : `${milestone.year} Milestone`);

  const storyCard = (
    <article
      className={`group rounded-2xl border p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7 ${
        isAnniversary
          ? "border-amber-400/70 bg-gradient-to-br from-white via-[#F0FDF4] to-[#FEFCE8]"
          : "border-surface-border bg-white hover:border-brand-primary/40"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
            isAnniversary
              ? "border border-amber-300 bg-amber-100 text-amber-900"
              : "bg-brand-light text-brand-dark"
          }`}
        >
          {isAnniversary ? (
            <CalendarClock className="h-3.5 w-3.5 text-amber-700" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5 text-brand-primary" />
          )}
          {badgeText}
        </span>

        <span
          className={`font-heading text-2xl font-black tracking-tight sm:text-3xl ${
            isAnniversary ? "text-amber-600" : "text-brand-primary/85"
          }`}
        >
          {milestone.year}
        </span>
      </div>

      <h3 className="mt-4 font-heading text-xl font-extrabold text-brand-dark sm:text-2xl">
        {milestone.title}
      </h3>

      <p className="mt-2.5 text-sm leading-relaxed text-ink-main sm:text-base">
        {milestone.description}
      </p>

      {milestone.location ? (
        <div
          className={`mt-4 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
            isAnniversary
              ? "bg-amber-100/80 text-amber-900"
              : "bg-brand-tint text-brand-forest"
          }`}
        >
          <Icon className="h-3.5 w-3.5 shrink-0" />
          <span>{milestone.location}</span>
        </div>
      ) : null}
    </article>
  );

  const visualCard = (
    <MilestoneVisual
      milestone={milestone}
      companyName={companyName}
      logoUrl={logoUrl}
    />
  );

  return (
    <div
      ref={rowRef}
      className={`relative transition-all duration-700 ${
        hasEntered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-95"
      }`}
    >
      {/* Mobile Layout (left timeline indicator + stacked card) */}
      <div className="flex items-start gap-4 md:hidden">
        <div
          className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white font-heading text-xs font-extrabold shadow-md transition-transform duration-300 ${
            isAnniversary
              ? "bg-gradient-to-br from-amber-500 to-brand-dark text-white"
              : inViewport
                ? "scale-110 bg-brand-primary text-white ring-4 ring-brand-light"
                : "bg-brand-dark text-white"
          }`}
        >
          {milestone.year}
        </div>
        <div className="min-w-0 flex-1 space-y-4 pb-2">
          {visualCard}
          {storyCard}
        </div>
      </div>

      {/* Desktop Alternating Layout */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8 lg:gap-10">
        <div>{isEven ? storyCard : visualCard}</div>

        {/* Center Year Node */}
        <div className="relative z-10 flex flex-col items-center">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full border-4 border-white font-heading text-sm font-black shadow-lg transition-all duration-300 ${
              isAnniversary
                ? `bg-gradient-to-br from-amber-500 via-amber-400 to-brand-dark text-white ${
                    inViewport ? "scale-110 ring-4 ring-amber-200" : ""
                  }`
                : inViewport
                  ? "scale-110 bg-brand-primary text-white ring-4 ring-brand-light"
                  : "bg-brand-dark text-white"
            }`}
          >
            {milestone.year}
          </div>
          {isAnniversary ? (
            <span className="mt-1.5 whitespace-nowrap rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900 shadow-sm">
              Upcoming
            </span>
          ) : null}
        </div>

        <div>{isEven ? visualCard : storyCard}</div>
      </div>
    </div>
  );
}

export function OurJourneyTimeline({
  badge,
  heading,
  description,
  milestones,
  companyName,
  logoUrl,
}: OurJourneyTimelineProps) {
  return (
    <section
      id="our-journey"
      className="border-y border-surface-border bg-brand-tint/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-dark">
            <Clock className="h-3.5 w-3.5 text-brand-primary" />
            {badge}
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl lg:text-[2.65rem]">
            {heading}
          </h2>
          {description ? (
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {description}
            </p>
          ) : null}
        </div>

        {/* Vertical Timeline */}
        {milestones.length > 0 ? (
          <div className="relative mt-14">
            {/* Connecting Line (left on mobile, centered on md+) */}
            <div
              className="absolute bottom-6 left-6 top-6 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-primary via-brand-secondary to-amber-500/80 md:left-1/2"
              aria-hidden="true"
            />

            <div className="space-y-12 md:space-y-16">
              {milestones.map((milestone, index) => (
                <TimelineMilestoneRow
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                  companyName={companyName}
                  logoUrl={logoUrl}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-brand-primary/40 bg-white p-10 text-center">
            <Clock className="mx-auto h-10 w-10 text-brand-primary" />
            <p className="mt-3 font-heading text-lg font-bold text-brand-dark">
              Our Engineering Journey Continues
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
