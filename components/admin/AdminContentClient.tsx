"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";
import { AdminAboutEditor } from "@/components/admin/AdminAboutEditor";
import { AdminServicesPageEditor } from "@/components/admin/AdminServicesPageEditor";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/constants/defaults";
import {
  getCachedAdminData,
  setCachedAdminData,
} from "@/lib/utils/admin-client-cache";
import type { WebsiteSettings } from "@/types";

type TabKey = "homepage" | "about" | "services" | "pages" | "footer" | "seo";

export function AdminContentClient() {
  const router = useRouter();
  const [settings, setSettings] = useState<WebsiteSettings>(
    () => getCachedAdminData<WebsiteSettings>("content") ?? DEFAULT_WEBSITE_SETTINGS
  );
  const [loading, setLoading] = useState(() => !getCachedAdminData("content"));
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("homepage");
  const [keywordsText, setKeywordsText] = useState(
    () =>
      (getCachedAdminData<WebsiteSettings>("content")?.seo?.keywords || []).join(
        ", "
      )
  );

  useEffect(() => {
    const load = async () => {
      const hasCached = Boolean(getCachedAdminData("content"));
      if (!hasCached) setLoading(true);
      try {
        const res = await fetch("/api/admin/content", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.settings) {
          setSettings(data.settings);
          setCachedAdminData("content", data.settings);
          setKeywordsText((data.settings.seo?.keywords || []).join(", "));
        }
      } catch {
        if (!hasCached) {
          toast.error("Failed to load website content settings.");
        }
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
          storyHighlights: settings.aboutPage.storyHighlights
            .map((h) => h.trim())
            .filter(Boolean),
          storyImages: settings.aboutPage.storyImages
            .map((img) => img.trim())
            .filter(Boolean),
          coreValues: settings.aboutPage.coreValues.filter(
            (v) => v.number.trim() && v.title.trim() && v.description.trim()
          ),
          historyTimeline: settings.aboutPage.historyTimeline.filter(
            (t) => t.shortNode.trim() && t.title.trim() && t.description.trim()
          ),
          teamMembers: settings.aboutPage.teamMembers.filter(
            (m) => m.name.trim() && m.role.trim() && m.experience.trim() && m.bio.trim()
          ),
          manufacturingCapabilities:
            settings.aboutPage.manufacturingCapabilities
              .map((c) => c.trim())
              .filter(Boolean),
          whyChoosePoints: settings.aboutPage.whyChoosePoints
            .map((p) => p.trim())
            .filter(Boolean),
        },
        servicesPage: {
          ...settings.servicesPage,
          repairHighlights: settings.servicesPage.repairHighlights
            .map((h) => h.trim())
            .filter(Boolean),
          repairImages: settings.servicesPage.repairImages
            .map((img) => img.trim())
            .filter(Boolean),
          hydraulicItems: settings.servicesPage.hydraulicItems
            .map((h) => h.trim())
            .filter(Boolean),
          hydraulicImages: settings.servicesPage.hydraulicImages
            .map((img) => img.trim())
            .filter(Boolean),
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
        <AdminAboutEditor
          value={settings.aboutPage}
          onChange={(updater) =>
            setSettings((prev) => ({
              ...prev,
              aboutPage: updater(prev.aboutPage),
            }))
          }
        />
      ) : null}

      {/* Services Page Tab */}
      {activeTab === "services" ? (
        <AdminServicesPageEditor
          value={settings.servicesPage}
          onChange={(updater) =>
            setSettings((prev) => ({
              ...prev,
              servicesPage: updater(prev.servicesPage),
            }))
          }
        />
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
