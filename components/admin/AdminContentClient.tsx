"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  DEFAULT_WEBSITE_SETTINGS,
  PRODUCT_CATEGORIES,
} from "@/lib/constants/defaults";
import type { ProductCategory, WebsiteSettings } from "@/types";

type TabKey = "homepage" | "about" | "services" | "pages" | "footer" | "seo";

export function AdminContentClient() {
  const router = useRouter();
  const [settings, setSettings] = useState<WebsiteSettings>(
    DEFAULT_WEBSITE_SETTINGS
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("homepage");
  const [keywordsText, setKeywordsText] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/content", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.settings) {
          setSettings(data.settings);
          setKeywordsText((data.settings.seo?.keywords || []).join(", "));
        }
      } catch {
        toast.error("Failed to load website content settings.");
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        homepage: {
          ...settings.homepage,
          aboutHighlights: settings.homepage.aboutHighlights
            .map((item) => item.trim())
            .filter(Boolean),
          whyChoosePoints: settings.homepage.whyChoosePoints.filter(
            (p) => p.title.trim() && p.description.trim()
          ),
        },
        aboutPage: {
          ...settings.aboutPage,
          manufacturingCapabilities:
            settings.aboutPage.manufacturingCapabilities
              .map((c) => c.trim())
              .filter(Boolean),
        },
        servicesPage: {
          ...settings.servicesPage,
          capabilities: settings.servicesPage.capabilities.filter(
            (c) => c.title.trim() && c.description.trim() && c.image.trim()
          ),
          whyChoosePoints: settings.servicesPage.whyChoosePoints.filter(
            (p) => p.title.trim() && p.description.trim()
          ),
          processSteps: settings.servicesPage.processSteps.filter(
            (s) => s.step.trim() && s.title.trim() && s.description.trim()
          ),
        },
        productsPage: settings.productsPage,
        galleryPage: settings.galleryPage,
        contactPage: settings.contactPage,
        quotePage: settings.quotePage,
        footer: settings.footer,
        seo: {
          ...settings.seo,
          keywords: keywordsText
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        const firstFieldErr = data.details
          ? Object.values(data.details).flat()[0]
          : null;
        throw new Error(
          data.error || (firstFieldErr as string) || "Save failed."
        );
      }

      setSettings(data.settings);
      setKeywordsText((data.settings.seo?.keywords || []).join(", "));
      router.refresh();
      toast.success("Website content saved and published.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="h-96 animate-pulse rounded-2xl border border-surface-border bg-white" />
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
            Website Content Management (CMS)
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Edit homepage sections, About Us, Engineering Services, all page banners, footer details, and SEO metadata.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-secondary disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
          ) : (
            <Save className="h-4 w-4 shrink-0" />
          )}
          Save & Publish Changes
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-surface-border pb-3">
        {(
          [
            { key: "homepage", label: "Homepage" },
            { key: "about", label: "About Us Page" },
            { key: "services", label: "Services Page" },
            { key: "pages", label: "Other Pages" },
            { key: "footer", label: "Footer" },
            { key: "seo", label: "SEO & Metadata" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
              activeTab === tab.key
                ? "bg-brand-dark text-white"
                : "border border-surface-border bg-white text-brand-dark hover:bg-brand-tint"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Homepage Tab */}
      {activeTab === "homepage" ? (
        <div className="space-y-6 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Hero Section
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Top Badge
              </label>
              <input
                type="text"
                value={settings.homepage.heroBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, heroBadge: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Main Heading
              </label>
              <input
                type="text"
                value={settings.homepage.heroHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, heroHeading: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Supporting Subtitle
              </label>
              <input
                type="text"
                value={settings.homepage.heroSubtitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, heroSubtitle: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Description
              </label>
              <textarea
                rows={3}
                value={settings.homepage.heroDescription}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      heroDescription: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Primary CTA Button Text
              </label>
              <input
                type="text"
                value={settings.homepage.heroPrimaryCtaText}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      heroPrimaryCtaText: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Secondary CTA Button Text
              </label>
              <input
                type="text"
                value={settings.homepage.heroSecondaryCtaText}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      heroSecondaryCtaText: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2 space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Background Image
              </label>
              <ImageUploader
                folder="branding"
                label="Upload Hero Image"
                value={settings.homepage.heroImage}
                onUploaded={({ url }) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, heroImage: url },
                  }))
                }
              />
              <input
                type="text"
                value={settings.homepage.heroImage}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, heroImage: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            About Preview Section
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                About Section Badge
              </label>
              <input
                type="text"
                value={settings.homepage.aboutBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, aboutBadge: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                About Preview Heading
              </label>
              <input
                type="text"
                value={settings.homepage.aboutHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, aboutHeading: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                About Preview Description
              </label>
              <textarea
                rows={3}
                value={settings.homepage.aboutDescription}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      aboutDescription: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2 space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
              <label className="block text-sm font-semibold text-brand-dark">
                About Preview Image
              </label>
              <ImageUploader
                folder="branding"
                label="Upload About Image"
                value={settings.homepage.aboutImage}
                onUploaded={({ url }) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, aboutImage: url },
                  }))
                }
              />
              <input
                type="text"
                value={settings.homepage.aboutImage}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, aboutImage: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
              />
            </div>

            <div className="sm:col-span-2 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-brand-dark">
                  About Preview Highlights
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setSettings((prev) => ({
                      ...prev,
                      homepage: {
                        ...prev.homepage,
                        aboutHighlights: [...prev.homepage.aboutHighlights, ""],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Highlight
                </button>
              </div>
              {settings.homepage.aboutHighlights.map((item, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => {
                      const copy = [...settings.homepage.aboutHighlights];
                      copy[idx] = e.target.value;
                      setSettings((prev) => ({
                        ...prev,
                        homepage: {
                          ...prev.homepage,
                          aboutHighlights: copy,
                        },
                      }));
                    }}
                    className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        homepage: {
                          ...prev.homepage,
                          aboutHighlights:
                            prev.homepage.aboutHighlights.filter(
                              (_, i) => i !== idx
                            ),
                        },
                      }))
                    }
                    className="rounded-lg border px-2.5 text-red-600"
                    aria-label="Remove highlight"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Section Headings & Visibility
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                { key: "showProductsSection", label: "Show Products Section" },
                { key: "showServicesSection", label: "Show Services Section" },
                { key: "showWhyChooseSection", label: "Show Why Choose Us" },
                { key: "showGallerySection", label: "Show Gallery Preview" },
              ] as const
            ).map((toggle) => (
              <label
                key={toggle.key}
                className="flex cursor-pointer items-center gap-2 rounded-xl border border-surface-border bg-brand-tint/40 px-3.5 py-2.5 text-xs font-semibold text-brand-dark"
              >
                <input
                  type="checkbox"
                  checked={settings.homepage[toggle.key]}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      homepage: {
                        ...prev.homepage,
                        [toggle.key]: e.target.checked,
                      },
                    }))
                  }
                  className="h-4 w-4 rounded text-brand-primary"
                />
                {toggle.label}
              </label>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Products Section Badge
              </label>
              <input
                type="text"
                value={settings.homepage.productsBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      productsBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Products Section Heading
              </label>
              <input
                type="text"
                value={settings.homepage.productsHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      productsHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Products Section Subheading
              </label>
              <input
                type="text"
                value={settings.homepage.productsSubheading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      productsSubheading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Services Section Badge
              </label>
              <input
                type="text"
                value={settings.homepage.servicesBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      servicesBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Services Section Heading
              </label>
              <input
                type="text"
                value={settings.homepage.servicesHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      servicesHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Services Section Subheading
              </label>
              <input
                type="text"
                value={settings.homepage.servicesSubheading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      servicesSubheading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Gallery Section Badge
              </label>
              <input
                type="text"
                value={settings.homepage.galleryBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      galleryBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Gallery Section Heading
              </label>
              <input
                type="text"
                value={settings.homepage.galleryHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      galleryHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Why Choose Us Section
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Why Choose Badge
              </label>
              <input
                type="text"
                value={settings.homepage.whyChooseBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      whyChooseBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Why Choose Heading
              </label>
              <input
                type="text"
                value={settings.homepage.whyChooseHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      whyChooseHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-brand-dark">
                Why Choose Us Cards
              </label>
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      whyChoosePoints: [
                        ...prev.homepage.whyChoosePoints,
                        { title: "", description: "" },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Point
              </button>
            </div>

            {settings.homepage.whyChoosePoints.map((point, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/30 p-3.5"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Title"
                    value={point.title}
                    onChange={(e) => {
                      const copy = [...settings.homepage.whyChoosePoints];
                      copy[idx] = { ...copy[idx]!, title: e.target.value };
                      setSettings((prev) => ({
                        ...prev,
                        homepage: { ...prev.homepage, whyChoosePoints: copy },
                      }));
                    }}
                    className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        homepage: {
                          ...prev.homepage,
                          whyChoosePoints:
                            prev.homepage.whyChoosePoints.filter(
                              (_, i) => i !== idx
                            ),
                        },
                      }))
                    }
                    className="rounded-lg border bg-white px-2.5 text-red-600"
                    aria-label="Remove point"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={point.description}
                  onChange={(e) => {
                    const copy = [...settings.homepage.whyChoosePoints];
                    copy[idx] = { ...copy[idx]!, description: e.target.value };
                    setSettings((prev) => ({
                      ...prev,
                      homepage: { ...prev.homepage, whyChoosePoints: copy },
                    }));
                  }}
                  className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Bottom Call-to-Action Section
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                CTA Heading
              </label>
              <input
                type="text"
                value={settings.homepage.ctaHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: { ...prev.homepage, ctaHeading: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                CTA Description
              </label>
              <textarea
                rows={2}
                value={settings.homepage.ctaDescription}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    homepage: {
                      ...prev.homepage,
                      ctaDescription: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* About Us Tab */}
      {activeTab === "about" ? (
        <div className="space-y-5 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Badge
              </label>
              <input
                type="text"
                value={settings.aboutPage.heroBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: { ...prev.aboutPage, heroBadge: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Page Hero Title
              </label>
              <input
                type="text"
                value={settings.aboutPage.heroTitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: { ...prev.aboutPage, heroTitle: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-sm font-semibold text-brand-dark">
                Page Hero Subtitle
              </label>
              <input
                type="text"
                value={settings.aboutPage.heroSubtitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      heroSubtitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Introduction Heading
            </label>
            <input
              type="text"
              value={settings.aboutPage.introHeading}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, introHeading: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Company Introduction
            </label>
            <textarea
              rows={3}
              value={settings.aboutPage.introduction}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, introduction: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Company Description
            </label>
            <textarea
              rows={3}
              value={settings.aboutPage.description}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, description: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>

          <div className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
            <label className="block text-sm font-semibold text-brand-dark">
              Workshop Showcase Image
            </label>
            <ImageUploader
              folder="branding"
              label="Upload Workshop Image"
              value={settings.aboutPage.workshopImage}
              onUploaded={({ url }) =>
                setSettings((prev) => ({
                  ...prev,
                  aboutPage: { ...prev.aboutPage, workshopImage: url },
                }))
              }
            />
            <input
              type="text"
              value={settings.aboutPage.workshopImage}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  aboutPage: {
                    ...prev.aboutPage,
                    workshopImage: e.target.value,
                  },
                }))
              }
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Capabilities Section Heading
              </label>
              <input
                type="text"
                value={settings.aboutPage.capabilitiesHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      capabilitiesHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Engineering Services Heading
              </label>
              <input
                type="text"
                value={settings.aboutPage.engineeringHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      engineeringHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Coir Industry Solutions Overview
              </label>
              <textarea
                rows={3}
                value={settings.aboutPage.coirIndustrySolutions}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      coirIndustrySolutions: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Hydraulic & Repair Services Overview
              </label>
              <textarea
                rows={3}
                value={settings.aboutPage.engineeringServicesOverview}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      engineeringServicesOverview: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-brand-dark">
                Manufacturing Capabilities List
              </label>
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      manufacturingCapabilities: [
                        ...prev.aboutPage.manufacturingCapabilities,
                        "",
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Capability
              </button>
            </div>
            {settings.aboutPage.manufacturingCapabilities.map((cap, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="text"
                  value={cap}
                  onChange={(e) => {
                    const copy = [...settings.aboutPage.manufacturingCapabilities];
                    copy[idx] = e.target.value;
                    setSettings((prev) => ({
                      ...prev,
                      aboutPage: {
                        ...prev.aboutPage,
                        manufacturingCapabilities: copy,
                      },
                    }));
                  }}
                  className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSettings((prev) => ({
                      ...prev,
                      aboutPage: {
                        ...prev.aboutPage,
                        manufacturingCapabilities:
                          prev.aboutPage.manufacturingCapabilities.filter(
                            (_, i) => i !== idx
                          ),
                      },
                    }))
                  }
                  className="rounded-lg border px-2.5 text-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Mission Heading
              </label>
              <input
                type="text"
                value={settings.aboutPage.missionHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      missionHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Vision Heading
              </label>
              <input
                type="text"
                value={settings.aboutPage.visionHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      visionHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Mission Statement
              </label>
              <textarea
                rows={3}
                value={settings.aboutPage.mission}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: { ...prev.aboutPage, mission: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Vision Statement
              </label>
              <textarea
                rows={3}
                value={settings.aboutPage.vision}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: { ...prev.aboutPage, vision: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-surface-border pt-4">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                About Page Bottom CTA Heading
              </label>
              <input
                type="text"
                value={settings.aboutPage.ctaHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: { ...prev.aboutPage, ctaHeading: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                About Page Bottom CTA Description
              </label>
              <textarea
                rows={2}
                value={settings.aboutPage.ctaDescription}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    aboutPage: {
                      ...prev.aboutPage,
                      ctaDescription: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Services Page Tab */}
      {activeTab === "services" ? (
        <div className="space-y-6 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <div className="flex flex-col gap-2 rounded-xl border border-brand-light bg-brand-tint/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-ink-main">
              Edit headings, manufacturing capability cards, benefits, and workflow steps on the Services page here. To edit individual Core Service cards, visit{" "}
              <Link
                href="/admin/services"
                className="font-bold text-brand-primary underline"
              >
                Services Management
              </Link>
              .
            </p>
          </div>

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Services Hero & Core Header
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Badge
              </label>
              <input
                type="text"
                value={settings.servicesPage.heroBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      heroBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Title
              </label>
              <input
                type="text"
                value={settings.servicesPage.heroTitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      heroTitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Hero Subtitle
              </label>
              <textarea
                rows={2}
                value={settings.servicesPage.heroSubtitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      heroSubtitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2 space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
              <label className="block text-sm font-semibold text-brand-dark">
                Services Hero Background Image
              </label>
              <ImageUploader
                folder="services"
                label="Upload Services Hero Image"
                value={settings.servicesPage.heroImage}
                onUploaded={({ url }) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: { ...prev.servicesPage, heroImage: url },
                  }))
                }
              />
              <input
                type="text"
                value={settings.servicesPage.heroImage}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      heroImage: e.target.value,
                    },
                  }))
                }
                className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Core Services Badge
              </label>
              <input
                type="text"
                value={settings.servicesPage.coreBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      coreBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Core Services Heading
              </label>
              <input
                type="text"
                value={settings.servicesPage.coreHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      coreHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Core Services Subheading
              </label>
              <input
                type="text"
                value={settings.servicesPage.coreSubheading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      coreSubheading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Machinery Manufacturing Capabilities
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Section Badge
              </label>
              <input
                type="text"
                value={settings.servicesPage.capabilitiesBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      capabilitiesBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Section Heading
              </label>
              <input
                type="text"
                value={settings.servicesPage.capabilitiesHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      capabilitiesHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Section Subheading
              </label>
              <input
                type="text"
                value={settings.servicesPage.capabilitiesSubheading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      capabilitiesSubheading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-brand-dark">
                Capability Cards
              </label>
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      capabilities: [
                        ...prev.servicesPage.capabilities,
                        {
                          title: "",
                          category: PRODUCT_CATEGORIES[0]!,
                          image:
                            "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
                          description: "",
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Capability Card
              </button>
            </div>
            {settings.servicesPage.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="space-y-3 rounded-xl border border-surface-border bg-brand-tint/30 p-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    placeholder="Capability Title"
                    value={cap.title}
                    onChange={(e) => {
                      const copy = [...settings.servicesPage.capabilities];
                      copy[idx] = { ...copy[idx]!, title: e.target.value };
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: { ...prev.servicesPage, capabilities: copy },
                      }));
                    }}
                    className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
                  />
                  <select
                    value={cap.category}
                    onChange={(e) => {
                      const copy = [...settings.servicesPage.capabilities];
                      copy[idx] = {
                        ...copy[idx]!,
                        category: e.target.value as ProductCategory,
                      };
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: { ...prev.servicesPage, capabilities: copy },
                      }));
                    }}
                    className="rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: {
                          ...prev.servicesPage,
                          capabilities: prev.servicesPage.capabilities.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      }))
                    }
                    className="self-start rounded-lg border bg-white p-2 text-red-600"
                    aria-label="Remove capability card"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={cap.description}
                  onChange={(e) => {
                    const copy = [...settings.servicesPage.capabilities];
                    copy[idx] = { ...copy[idx]!, description: e.target.value };
                    setSettings((prev) => ({
                      ...prev,
                      servicesPage: { ...prev.servicesPage, capabilities: copy },
                    }));
                  }}
                  className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
                />
                <div className="space-y-2">
                  <ImageUploader
                    folder="services"
                    label="Upload Capability Image"
                    value={cap.image}
                    onUploaded={({ url }) => {
                      const copy = [...settings.servicesPage.capabilities];
                      copy[idx] = { ...copy[idx]!, image: url };
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: {
                          ...prev.servicesPage,
                          capabilities: copy,
                        },
                      }));
                    }}
                  />
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={cap.image}
                    onChange={(e) => {
                      const copy = [...settings.servicesPage.capabilities];
                      copy[idx] = { ...copy[idx]!, image: e.target.value };
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: {
                          ...prev.servicesPage,
                          capabilities: copy,
                        },
                      }));
                    }}
                    className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Why Choose Us & Process Steps
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Why Choose Badge
              </label>
              <input
                type="text"
                value={settings.servicesPage.whyChooseBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      whyChooseBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Why Choose Heading
              </label>
              <input
                type="text"
                value={settings.servicesPage.whyChooseHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      whyChooseHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-brand-dark">
                Why Choose Points
              </label>
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      whyChoosePoints: [
                        ...prev.servicesPage.whyChoosePoints,
                        { title: "", description: "" },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Point
              </button>
            </div>
            {settings.servicesPage.whyChoosePoints.map((point, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/30 p-3.5"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Title"
                    value={point.title}
                    onChange={(e) => {
                      const copy = [...settings.servicesPage.whyChoosePoints];
                      copy[idx] = { ...copy[idx]!, title: e.target.value };
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: {
                          ...prev.servicesPage,
                          whyChoosePoints: copy,
                        },
                      }));
                    }}
                    className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: {
                          ...prev.servicesPage,
                          whyChoosePoints:
                            prev.servicesPage.whyChoosePoints.filter(
                              (_, i) => i !== idx
                            ),
                        },
                      }))
                    }
                    className="rounded-lg border bg-white px-2.5 text-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={point.description}
                  onChange={(e) => {
                    const copy = [...settings.servicesPage.whyChoosePoints];
                    copy[idx] = { ...copy[idx]!, description: e.target.value };
                    setSettings((prev) => ({
                      ...prev,
                      servicesPage: {
                        ...prev.servicesPage,
                        whyChoosePoints: copy,
                      },
                    }));
                  }}
                  className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Process Badge
              </label>
              <input
                type="text"
                value={settings.servicesPage.processBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      processBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Process Heading
              </label>
              <input
                type="text"
                value={settings.servicesPage.processHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      processHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Process Subheading
              </label>
              <input
                type="text"
                value={settings.servicesPage.processSubheading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      processSubheading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-brand-dark">
                Process Steps
              </label>
              <button
                type="button"
                onClick={() =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      processSteps: [
                        ...prev.servicesPage.processSteps,
                        {
                          step: String(
                            prev.servicesPage.processSteps.length + 1
                          ).padStart(2, "0"),
                          title: "",
                          description: "",
                        },
                      ],
                    },
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Step
              </button>
            </div>
            {settings.servicesPage.processSteps.map((st, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/30 p-3.5"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="01"
                    value={st.step}
                    onChange={(e) => {
                      const copy = [...settings.servicesPage.processSteps];
                      copy[idx] = { ...copy[idx]!, step: e.target.value };
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: { ...prev.servicesPage, processSteps: copy },
                      }));
                    }}
                    className="w-20 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Step Title"
                    value={st.title}
                    onChange={(e) => {
                      const copy = [...settings.servicesPage.processSteps];
                      copy[idx] = { ...copy[idx]!, title: e.target.value };
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: { ...prev.servicesPage, processSteps: copy },
                      }));
                    }}
                    className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        servicesPage: {
                          ...prev.servicesPage,
                          processSteps: prev.servicesPage.processSteps.filter(
                            (_, i) => i !== idx
                          ),
                        },
                      }))
                    }
                    className="rounded-lg border bg-white px-2.5 text-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Step description"
                  value={st.description}
                  onChange={(e) => {
                    const copy = [...settings.servicesPage.processSteps];
                    copy[idx] = { ...copy[idx]!, description: e.target.value };
                    setSettings((prev) => ({
                      ...prev,
                      servicesPage: { ...prev.servicesPage, processSteps: copy },
                    }));
                  }}
                  className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          <hr className="border-surface-border" />

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Services Final CTA Heading
              </label>
              <input
                type="text"
                value={settings.servicesPage.ctaHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      ctaHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Services Final CTA Description
              </label>
              <textarea
                rows={2}
                value={settings.servicesPage.ctaDescription}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    servicesPage: {
                      ...prev.servicesPage,
                      ctaDescription: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Other Pages Tab */}
      {activeTab === "pages" ? (
        <div className="space-y-6 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Products Catalog Page Banner
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Badge
              </label>
              <input
                type="text"
                value={settings.productsPage.heroBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    productsPage: {
                      ...prev.productsPage,
                      heroBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Heading
              </label>
              <input
                type="text"
                value={settings.productsPage.heroTitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    productsPage: {
                      ...prev.productsPage,
                      heroTitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Subtitle
              </label>
              <textarea
                rows={2}
                value={settings.productsPage.heroSubtitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    productsPage: {
                      ...prev.productsPage,
                      heroSubtitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Gallery Page Banner
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Badge
              </label>
              <input
                type="text"
                value={settings.galleryPage.heroBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    galleryPage: {
                      ...prev.galleryPage,
                      heroBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Heading
              </label>
              <input
                type="text"
                value={settings.galleryPage.heroTitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    galleryPage: {
                      ...prev.galleryPage,
                      heroTitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Subtitle
              </label>
              <textarea
                rows={2}
                value={settings.galleryPage.heroSubtitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    galleryPage: {
                      ...prev.galleryPage,
                      heroSubtitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Contact Us Page Banner
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Badge
              </label>
              <input
                type="text"
                value={settings.contactPage.heroBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    contactPage: {
                      ...prev.contactPage,
                      heroBadge: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Heading
              </label>
              <input
                type="text"
                value={settings.contactPage.heroTitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    contactPage: {
                      ...prev.contactPage,
                      heroTitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Subtitle
              </label>
              <textarea
                rows={2}
                value={settings.contactPage.heroSubtitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    contactPage: {
                      ...prev.contactPage,
                      heroSubtitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <hr className="border-surface-border" />

          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Request a Quotation Page
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Badge
              </label>
              <input
                type="text"
                value={settings.quotePage.heroBadge}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    quotePage: { ...prev.quotePage, heroBadge: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-brand-dark">
                Heading
              </label>
              <input
                type="text"
                value={settings.quotePage.heroTitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    quotePage: { ...prev.quotePage, heroTitle: e.target.value },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Subtitle
              </label>
              <textarea
                rows={2}
                value={settings.quotePage.heroSubtitle}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    quotePage: {
                      ...prev.quotePage,
                      heroSubtitle: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Sidebar Box Heading
              </label>
              <input
                type="text"
                value={settings.quotePage.asideHeading}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    quotePage: {
                      ...prev.quotePage,
                      asideHeading: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-brand-dark">
                Sidebar Box Description
              </label>
              <textarea
                rows={2}
                value={settings.quotePage.asideDescription}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    quotePage: {
                      ...prev.quotePage,
                      asideDescription: e.target.value,
                    },
                  }))
                }
                className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Footer Tab */}
      {activeTab === "footer" ? (
        <div className="space-y-4 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Footer Company Description
            </label>
            <textarea
              rows={3}
              value={settings.footer.description}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  footer: { ...prev.footer, description: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Copyright Text
            </label>
            <input
              type="text"
              value={settings.footer.copyrightText}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  footer: { ...prev.footer, copyrightText: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
        </div>
      ) : null}

      {/* SEO Tab */}
      {activeTab === "seo" ? (
        <div className="space-y-4 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Default Website Title
            </label>
            <input
              type="text"
              value={settings.seo.siteTitle}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, siteTitle: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Meta Description
            </label>
            <textarea
              rows={3}
              value={settings.seo.metaDescription}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, metaDescription: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Keywords (comma separated)
            </label>
            <textarea
              rows={2}
              value={keywordsText}
              onChange={(e) => setKeywordsText(e.target.value)}
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
            <label className="block text-sm font-semibold text-brand-dark">
              Social Share / OpenGraph Image
            </label>
            <ImageUploader
              folder="branding"
              label="Upload OG Image"
              value={settings.seo.ogImage}
              onUploaded={({ url }) =>
                setSettings((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, ogImage: url },
                }))
              }
            />
            <input
              type="text"
              value={settings.seo.ogImage}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  seo: { ...prev.seo, ogImage: e.target.value },
                }))
              }
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
            />
          </div>
        </div>
      ) : null}
    </form>
  );
}
