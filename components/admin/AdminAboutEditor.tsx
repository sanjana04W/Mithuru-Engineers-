"use client";

import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";
import { ImageUploader } from "@/components/admin/ImageUploader";
import type { WebsiteSettings } from "@/types";

type AboutPageSettings = WebsiteSettings["aboutPage"];

interface AdminAboutEditorProps {
  value: AboutPageSettings;
  onChange: (updater: (prev: AboutPageSettings) => AboutPageSettings) => void;
}

export function AdminAboutEditor({ value, onChange }: AdminAboutEditorProps) {
  return (
    <div className="space-y-6 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
      {/* Hero Banner */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Hero Banner
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Hero Badge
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
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Page Hero Title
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
        <div className="sm:col-span-3">
          <label className="block text-sm font-semibold text-brand-dark">
            Page Hero Subtitle
          </label>
          <input
            type="text"
            value={value.heroSubtitle}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, heroSubtitle: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <hr className="border-surface-border" />

      {/* Our Story */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Where It Started – Our Story
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Section Label
          </label>
          <input
            type="text"
            value={value.storyBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, storyBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Main Heading
          </label>
          <input
            type="text"
            value={value.storyHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, storyHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Story Paragraphs (separate paragraphs with a blank line)
          </label>
          <textarea
            rows={6}
            value={value.storyContent}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, storyContent: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Story Highlights
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                storyHighlights: [...prev.storyHighlights, ""],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Highlight
          </button>
        </div>
        {value.storyHighlights.map((item, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const copy = [...value.storyHighlights];
                copy[idx] = e.target.value;
                onChange((prev) => ({ ...prev, storyHighlights: copy }));
              }}
              className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                onChange((prev) => ({
                  ...prev,
                  storyHighlights: prev.storyHighlights.filter(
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

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Story Workshop &amp; Machinery Photos (2-Column Grid)
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                storyImages: [...prev.storyImages, ""],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Photo
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {value.storyImages.map((imgUrl, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-dark">
                  Photo {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange((prev) => ({
                      ...prev,
                      storyImages: prev.storyImages.filter((_, i) => i !== idx),
                    }))
                  }
                  className="rounded-lg border bg-white p-1 text-red-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <ImageUploader
                folder="branding"
                label="Upload Photo"
                value={imgUrl}
                onUploaded={({ url }) => {
                  const copy = [...value.storyImages];
                  copy[idx] = url;
                  onChange((prev) => ({ ...prev, storyImages: copy }));
                }}
              />
              <input
                type="text"
                value={imgUrl}
                onChange={(e) => {
                  const copy = [...value.storyImages];
                  copy[idx] = e.target.value;
                  onChange((prev) => ({ ...prev, storyImages: copy }));
                }}
                placeholder="Image URL"
                className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      <hr className="border-surface-border" />

      {/* Company Profile & Mission/Vision */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Company Profile &amp; Mission / Vision
      </h2>
      <div>
        <label className="block text-sm font-semibold text-brand-dark">
          Company Profile Heading
        </label>
        <input
          type="text"
          value={value.introHeading}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, introHeading: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-brand-dark">
          Company Profile Paragraph 1
        </label>
        <textarea
          rows={3}
          value={value.introduction}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, introduction: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-brand-dark">
          Company Profile Paragraph 2
        </label>
        <textarea
          rows={3}
          value={value.description}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, description: e.target.value }))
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
          value={value.workshopImage}
          onUploaded={({ url }) =>
            onChange((prev) => ({ ...prev, workshopImage: url }))
          }
        />
        <input
          type="text"
          value={value.workshopImage}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, workshopImage: e.target.value }))
          }
          className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Mission Heading
          </label>
          <input
            type="text"
            value={value.missionHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, missionHeading: e.target.value }))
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
            value={value.visionHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, visionHeading: e.target.value }))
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
            value={value.mission}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, mission: e.target.value }))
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
            value={value.vision}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, vision: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <hr className="border-surface-border" />

      {/* Core Values */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        What We Stand For – Core Values
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Values Badge
          </label>
          <input
            type="text"
            value={value.valuesBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, valuesBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Values Heading
          </label>
          <input
            type="text"
            value={value.valuesHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, valuesHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Core Value Cards
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                coreValues: [
                  ...prev.coreValues,
                  {
                    number: String(prev.coreValues.length + 1).padStart(2, "0"),
                    title: "",
                    description: "",
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Value
          </button>
        </div>
        {value.coreValues.map((val, idx) => (
          <div
            key={idx}
            className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/30 p-3.5"
          >
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="01"
                value={val.number}
                onChange={(e) => {
                  const copy = [...value.coreValues];
                  copy[idx] = { ...copy[idx]!, number: e.target.value };
                  onChange((prev) => ({ ...prev, coreValues: copy }));
                }}
                className="w-16 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-bold"
              />
              <input
                type="text"
                placeholder="Value Title"
                value={val.title}
                onChange={(e) => {
                  const copy = [...value.coreValues];
                  copy[idx] = { ...copy[idx]!, title: e.target.value };
                  onChange((prev) => ({ ...prev, coreValues: copy }));
                }}
                className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
              />
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    coreValues: prev.coreValues.filter((_, i) => i !== idx),
                  }))
                }
                className="rounded-lg border bg-white px-2.5 text-red-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <textarea
              rows={2}
              placeholder="Value description"
              value={val.description}
              onChange={(e) => {
                const copy = [...value.coreValues];
                copy[idx] = { ...copy[idx]!, description: e.target.value };
                onChange((prev) => ({ ...prev, coreValues: copy }));
              }}
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>

      <hr className="border-surface-border" />

      {/* History / Our Journey Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Our Journey – How We Grew
          </h2>
          <p className="text-xs text-ink-secondary">
            Edit section heading and supporting text here, or manage all timeline milestones in the dedicated Journey Manager.
          </p>
        </div>
        <Link
          href="/admin/journey"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-secondary"
        >
          Manage Journey Milestones
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Section Label
          </label>
          <input
            type="text"
            value={value.historyBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, historyBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Main Heading
          </label>
          <input
            type="text"
            value={value.historyHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, historyHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Supporting Description
          </label>
          <textarea
            rows={3}
            value={value.historyDescription}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                historyDescription: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <hr className="border-surface-border" />

      {/* Team Members */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Meet Our Team
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Team Badge
          </label>
          <input
            type="text"
            value={value.teamBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, teamBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Team Heading
          </label>
          <input
            type="text"
            value={value.teamHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, teamHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Team Supporting Description
          </label>
          <textarea
            rows={2}
            value={value.teamSubheading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, teamSubheading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Team Member Cards
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                teamMembers: [
                  ...prev.teamMembers,
                  {
                    name: "",
                    role: "",
                    experience: "",
                    bio: "",
                    imageUrl: "",
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Team Member
          </button>
        </div>

        {value.teamMembers.map((member, idx) => (
          <div
            key={idx}
            className="space-y-3 rounded-xl border border-surface-border bg-brand-tint/30 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-dark">
                Team Member {idx + 1}
              </span>
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    teamMembers: prev.teamMembers.filter((_, i) => i !== idx),
                  }))
                }
                className="rounded-lg border bg-white p-1 text-red-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                placeholder="Name (e.g. Chinthana)"
                value={member.name}
                onChange={(e) => {
                  const copy = [...value.teamMembers];
                  copy[idx] = { ...copy[idx]!, name: e.target.value };
                  onChange((prev) => ({ ...prev, teamMembers: copy }));
                }}
                className="rounded-xl border border-surface-border bg-white px-3 py-2 text-sm font-semibold"
              />
              <input
                type="text"
                placeholder="Position / Role"
                value={member.role}
                onChange={(e) => {
                  const copy = [...value.teamMembers];
                  copy[idx] = { ...copy[idx]!, role: e.target.value };
                  onChange((prev) => ({ ...prev, teamMembers: copy }));
                }}
                className="rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Experience (e.g. 30 Years of Experience)"
                value={member.experience}
                onChange={(e) => {
                  const copy = [...value.teamMembers];
                  copy[idx] = { ...copy[idx]!, experience: e.target.value };
                  onChange((prev) => ({ ...prev, teamMembers: copy }));
                }}
                className="rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
              />
            </div>

            <textarea
              rows={2}
              placeholder="Biography / Responsibilities"
              value={member.bio}
              onChange={(e) => {
                const copy = [...value.teamMembers];
                copy[idx] = { ...copy[idx]!, bio: e.target.value };
                onChange((prev) => ({ ...prev, teamMembers: copy }));
              }}
              className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
            />

            <div className="space-y-2 rounded-xl border border-surface-border bg-white p-3">
              <label className="block text-xs font-semibold text-brand-dark">
                Profile Photo (optional — leave empty to show clean portrait placeholder)
              </label>
              <ImageUploader
                folder="branding"
                label="Upload Portrait"
                value={member.imageUrl}
                onUploaded={({ url }) => {
                  const copy = [...value.teamMembers];
                  copy[idx] = { ...copy[idx]!, imageUrl: url };
                  onChange((prev) => ({ ...prev, teamMembers: copy }));
                }}
                onClear={() => {
                  const copy = [...value.teamMembers];
                  copy[idx] = { ...copy[idx]!, imageUrl: "" };
                  onChange((prev) => ({ ...prev, teamMembers: copy }));
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <hr className="border-surface-border" />

      {/* Capabilities, Why Choose Us & Visit / Final CTA */}
      <h2 className="font-heading text-lg font-bold text-brand-dark">
        Capabilities, Why Choose Us &amp; Visit / CTA
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Capabilities Badge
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
            Capabilities Section Heading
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
            Coir Industry Solutions Description
          </label>
          <textarea
            rows={2}
            value={value.coirIndustrySolutions}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                coirIndustrySolutions: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Why Choose Badge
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
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            Engineering Services Overview
          </label>
          <textarea
            rows={2}
            value={value.engineeringServicesOverview}
            onChange={(e) =>
              onChange((prev) => ({
                ...prev,
                engineeringServicesOverview: e.target.value,
              }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
      </div>

      <div className="space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
        <label className="block text-sm font-semibold text-brand-dark">
          Why Choose Machinery Featured Image
        </label>
        <ImageUploader
          folder="branding"
          label="Upload Machinery Image"
          value={value.whyChooseImage}
          onUploaded={({ url }) =>
            onChange((prev) => ({ ...prev, whyChooseImage: url }))
          }
        />
        <input
          type="text"
          value={value.whyChooseImage}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, whyChooseImage: e.target.value }))
          }
          className="w-full rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-brand-dark">
            Why Choose Mithuru Engineers Points
          </label>
          <button
            type="button"
            onClick={() =>
              onChange((prev) => ({
                ...prev,
                whyChoosePoints: [...prev.whyChoosePoints, ""],
              }))
            }
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Point
          </button>
        </div>
        {value.whyChoosePoints.map((pt, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              value={pt}
              onChange={(e) => {
                const copy = [...value.whyChoosePoints];
                copy[idx] = e.target.value;
                onChange((prev) => ({ ...prev, whyChoosePoints: copy }));
              }}
              className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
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
              className="rounded-lg border px-2.5 text-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-surface-border pt-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Visit Section Badge
          </label>
          <input
            type="text"
            value={value.visitBadge}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, visitBadge: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark">
            Visit Section Heading
          </label>
          <input
            type="text"
            value={value.visitHeading}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, visitHeading: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            About Page Final CTA Heading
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
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-brand-dark">
            About Page Final CTA Description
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
