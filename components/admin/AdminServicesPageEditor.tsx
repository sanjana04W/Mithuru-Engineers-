"use client";

import Link from "next/link";
import { Plus, X } from "lucide-react";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { WebsiteSettings } from "@/types";

type ServicesPageSettings = WebsiteSettings["servicesPage"];

interface AdminServicesPageEditorProps {
  value: ServicesPageSettings;
  onChange: (
    updater: (prev: ServicesPageSettings) => ServicesPageSettings
  ) => void;
}

export function AdminServicesPageEditor({
  value,
  onChange,
}: AdminServicesPageEditorProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
      <div className="flex flex-col gap-2 rounded-xl border border-brand-light bg-brand-tint/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-main">
          Edit headings, repair and hydraulic sections, feature cards, workflow steps, and inquiry CTA here. To edit individual Core Service cards loaded from Firestore, visit{" "}
          <Link
            href="/admin/services"
            className="font-bold text-brand-primary underline"
          >
            Services Management
          </Link>
          .
        </p>
      </div>

      {/* Hero Section */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Hero Section &amp; Core Services Header
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Hero Label
          </label>
          <input
            type="text"
            value={value.heroBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, heroBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Hero Main Heading
          </label>
          <input
            type="text"
            value={value.heroTitle}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, heroTitle: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Hero Supporting Heading
          </label>
          <input
            type="text"
            value={value.heroSupportingHeading}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                heroSupportingHeading: e.target.value,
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
            value={value.heroSubtitle}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, heroSubtitle: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2 space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
          <label className="block text-sm font-semibold text-brand-dark">
            Hero Machinery Image
          </label>
          <ImageUploader
            folder="services"
            label="Upload Hero Image"
            value={value.heroImage}
            onUploaded={({ url }) =>
              onChange((prev) => ({ ...prev, heroImage: url }))
            }
          />
          <input
            type="text"
            value={value.heroImage}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, heroImage: e.target.value }))
            }
            className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Core Services Label
          </label>
          <input
            type="text"
            value={value.coreBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, coreBadge: e.target.value }))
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
            value={value.coreHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, coreHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Core Services Description
          </label>
          <input
            type="text"
            value={value.coreSubheading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, coreSubheading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <hr className="border-surface-border" />

      {/* Repair Services */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Machinery Repair Services Section
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Repair Section Label
          </label>
          <input
            type="text"
            value={value.repairBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, repairBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Repair Heading
          </label>
          <input
            type="text"
            value={value.repairHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, repairHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Repair Description
          </label>
          <textarea
            rows={2}
            value={value.repairDescription}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                repairDescription: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Repair Highlights
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                repairHighlights: [...prev.repairHighlights, ""],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Highlight
          </button>
        </div>
        {value.repairHighlights.map((item, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const copy = [...value.repairHighlights];
                copy[idx] = e.target.value;
                onChange((prev) => ({ ...prev, repairHighlights: copy }));
              }}
              className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  repairHighlights: prev.repairHighlights.filter(
                    (_, i) => i !== idx
                  ),
                }))
              }
              className="rounded-lg border px-2.5 text-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {value.repairImages.map((imgUrl, idx) => (
          <div
            key={idx}
            className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-3.5"
          >
            <label className="block text-xs font-bold text-brand-dark">
              Repair Photo {idx + 1}
            </label>
            <ImageUploader
              folder="services"
              label="Upload Repair Photo"
              value={imgUrl}
              onUploaded={({ url }) => {
                const copy = [...value.repairImages];
                copy[idx] = url;
                onChange((prev) => ({ ...prev, repairImages: copy }));
              }}
            />
            <input
              type="text"
              value={imgUrl}
              onChange={(e) => {
                const copy = [...value.repairImages];
                copy[idx] = e.target.value;
                onChange((prev) => ({ ...prev, repairImages: copy }));
              }}
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
            />
          </div>
        ))}
      </div>

      <hr className="border-surface-border" />

      {/* Hydraulic Engineering Works */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Hydraulic Engineering Works Section
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Hydraulic Label
          </label>
          <input
            type="text"
            value={value.hydraulicBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, hydraulicBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Hydraulic Heading
          </label>
          <input
            type="text"
            value={value.hydraulicHeading}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                hydraulicHeading: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Hydraulic Description
          </label>
          <textarea
            rows={2}
            value={value.hydraulicDescription}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                hydraulicDescription: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Hydraulic Showcase Points
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                hydraulicItems: [...prev.hydraulicItems, ""],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Item
          </button>
        </div>
        {value.hydraulicItems.map((item, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const copy = [...value.hydraulicItems];
                copy[idx] = e.target.value;
                onChange((prev) => ({ ...prev, hydraulicItems: copy }));
              }}
              className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  hydraulicItems: prev.hydraulicItems.filter(
                    (_, i) => i !== idx
                  ),
                }))
              }
              className="rounded-lg border px-2.5 text-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {value.hydraulicImages.map((imgUrl, idx) => (
          <div
            key={idx}
            className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-3.5"
          >
            <label className="block text-xs font-bold text-brand-dark">
              Hydraulic Photo {idx + 1}
            </label>
            <ImageUploader
              folder="services"
              label="Upload Hydraulic Photo"
              value={imgUrl}
              onUploaded={({ url }) => {
                const copy = [...value.hydraulicImages];
                copy[idx] = url;
                onChange((prev) => ({ ...prev, hydraulicImages: copy }));
              }}
            />
            <input
              type="text"
              value={imgUrl}
              onChange={(e) => {
                const copy = [...value.hydraulicImages];
                copy[idx] = e.target.value;
                onChange((prev) => ({ ...prev, hydraulicImages: copy }));
              }}
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
            />
          </div>
        ))}
      </div>

      <hr className="border-surface-border" />

      {/* Capabilities Header, Why Choose & Process */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Capabilities Header, Why Choose &amp; Process
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Capabilities Label
          </label>
          <input
            type="text"
            value={value.capabilitiesBadge}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                capabilitiesBadge: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Capabilities Heading
          </label>
          <input
            type="text"
            value={value.capabilitiesHeading}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                capabilitiesHeading: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Capabilities Description
          </label>
          <input
            type="text"
            value={value.capabilitiesSubheading}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                capabilitiesSubheading: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Why Choose Label
          </label>
          <input
            type="text"
            value={value.whyChooseBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, whyChooseBadge: e.target.value }))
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
            value={value.whyChooseHeading}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                whyChooseHeading: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Why Choose Cards
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                whyChoosePoints: [
                  ...prev.whyChoosePoints,
                  { title: "", description: "" },
                ],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Card
          </button>
        </div>
        {value.whyChoosePoints.map((point, idx) => (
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
                  const copy = [...value.whyChoosePoints];
                  copy[idx] = { ...copy[idx]!, title: e.target.value };
                  onChange((prev) => ({ ...prev, whyChoosePoints: copy }));
                }}
                className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
              />
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    whyChoosePoints: prev.whyChoosePoints.filter(
                      (_, i) => i !== idx
                    ),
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
                const copy = [...value.whyChoosePoints];
                copy[idx] = { ...copy[idx]!, description: e.target.value };
                onChange((prev) => ({ ...prev, whyChoosePoints: copy }));
              }}
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Process Label
          </label>
          <input
            type="text"
            value={value.processBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, processBadge: e.target.value }))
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
            value={value.processHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, processHeading: e.target.value }))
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
            value={value.processSubheading}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                processSubheading: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Service Process Steps
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                processSteps: [
                  ...prev.processSteps,
                  {
                    step: String(prev.processSteps.length + 1).padStart(2, "0"),
                    title: "",
                    description: "",
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Step
          </button>
        </div>
        {value.processSteps.map((st, idx) => (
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
                  const copy = [...value.processSteps];
                  copy[idx] = { ...copy[idx]!, step: e.target.value };
                  onChange((prev) => ({ ...prev, processSteps: copy }));
                }}
                className="w-20 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-bold"
              />
              <input
                type="text"
                placeholder="Step Title"
                value={st.title}
                onChange={(e) => {
                  const copy = [...value.processSteps];
                  copy[idx] = { ...copy[idx]!, title: e.target.value };
                  onChange((prev) => ({ ...prev, processSteps: copy }));
                }}
                className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
              />
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    processSteps: prev.processSteps.filter((_, i) => i !== idx),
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
                const copy = [...value.processSteps];
                copy[idx] = { ...copy[idx]!, description: e.target.value };
                onChange((prev) => ({ ...prev, processSteps: copy }));
              }}
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>

      <hr className="border-surface-border" />

      {/* Inquiry & Final CTA */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Inquiry Section Heading
          </label>
          <input
            type="text"
            value={value.inquiryHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, inquiryHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Inquiry Section Description
          </label>
          <textarea
            rows={2}
            value={value.inquiryDescription}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                inquiryDescription: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Services Final CTA Heading
          </label>
          <input
            type="text"
            value={value.ctaHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, ctaHeading: e.target.value }))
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
            value={value.ctaDescription}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, ctaDescription: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
