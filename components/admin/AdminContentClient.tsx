"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/constants/defaults";
import type { WebsiteSettings } from "@/types";

type TabKey = "homepage" | "about" | "footer" | "seo";

export function AdminContentClient() {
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
      const payload: WebsiteSettings = {
        ...settings,
        seo: {
          ...settings.seo,
          keywords: keywordsText
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean),
        },
      };

      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed.");

      setSettings(data.settings);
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
            Edit homepage sections, About Us copy, footer details, and SEO metadata without touching code.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-secondary disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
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
            { key: "footer", label: "Footer" },
            { key: "seo", label: "SEO & Metadata" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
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
            About Preview & Section Visibility
          </h2>
          <div className="grid grid-cols-1 gap-4">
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
            <div>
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

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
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
            <div>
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
        </div>
      ) : null}
    </form>
  );
}
