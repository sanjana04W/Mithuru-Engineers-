"use client";

import { useEffect, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  Edit2,
  Loader2,
  MapPin,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ImageUploader } from "@/components/admin/ImageUploader";
import {
  getCachedAdminData,
  invalidateAdminClientCache,
  setCachedAdminData,
} from "@/lib/utils/admin-client-cache";
import type {
  JourneyMilestone,
  JourneyStatus,
  JourneyVisualType,
} from "@/types";

interface JourneyFormState {
  year: string;
  milestoneLabel: string;
  title: string;
  description: string;
  location: string;
  image: string;
  imagePath: string;
  visualType: JourneyVisualType;
  status: JourneyStatus;
  displayOrder: number;
  isUpcoming: boolean;
}

const EMPTY_MILESTONE: JourneyFormState = {
  year: "",
  milestoneLabel: "",
  title: "",
  description: "",
  location: "",
  image: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
  imagePath: "",
  visualType: "machinery",
  status: "Active",
  displayOrder: 1,
  isUpcoming: false,
};

export function AdminJourneyClient() {
  const [milestones, setMilestones] = useState<JourneyMilestone[]>(
    () => getCachedAdminData<JourneyMilestone[]>("journey") ?? []
  );
  const [loading, setLoading] = useState(() => !getCachedAdminData("journey"));
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<JourneyFormState>(EMPTY_MILESTONE);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<JourneyMilestone | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  const loadMilestones = async () => {
    const hasCached = Boolean(getCachedAdminData("journey"));
    if (!hasCached) setLoading(true);
    try {
      const res = await fetch("/api/admin/journey", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load milestones.");
      const list = data.milestones || [];
      setMilestones(list);
      setCachedAdminData("journey", list);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load milestones."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadMilestones();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_MILESTONE, displayOrder: milestones.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (item: JourneyMilestone) => {
    setEditingId(item.id);
    setForm({
      year: item.year,
      milestoneLabel: item.milestoneLabel || "",
      title: item.title,
      description: item.description,
      location: item.location || "",
      image: item.image || "",
      imagePath: item.imagePath || "",
      visualType: item.visualType || "machinery",
      status: item.status,
      displayOrder: item.displayOrder ?? 0,
      isUpcoming: Boolean(item.isUpcoming),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/journey/${editingId}`
        : "/api/admin/journey";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        const firstFieldErr = data.details
          ? Object.values(data.details).flat()[0]
          : null;
        throw new Error(
          (firstFieldErr as string) || data.error || "Save failed."
        );
      }

      toast.success(
        editingId
          ? "Milestone updated successfully."
          : "Milestone added successfully."
      );
      setModalOpen(false);
      await loadMilestones();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (item: JourneyMilestone) => {
    const nextStatus: JourneyStatus =
      item.status === "Active" ? "Inactive" : "Active";
    try {
      const res = await fetch(`/api/admin/journey/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error("Failed");
      setMilestones((prev) =>
        prev.map((m) => (m.id === item.id ? { ...m, status: nextStatus } : m))
      );
      toast.success(`Milestone marked ${nextStatus}.`);
    } catch {
      toast.error("Failed to update status.");
    }
  };

  const handleToggleUpcoming = async (item: JourneyMilestone) => {
    const nextUpcoming = !item.isUpcoming;
    try {
      const res = await fetch(`/api/admin/journey/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isUpcoming: nextUpcoming }),
      });
      if (!res.ok) throw new Error("Failed");
      setMilestones((prev) =>
        prev.map((m) =>
          m.id === item.id ? { ...m, isUpcoming: nextUpcoming } : m
        )
      );
      toast.success(
        nextUpcoming
          ? "Marked as upcoming milestone."
          : "Marked as completed milestone."
      );
    } catch {
      toast.error("Failed to update upcoming state.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/journey/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed.");
      toast.success("Milestone deleted.");
      setDeleteTarget(null);
      await loadMilestones();
    } catch {
      toast.error("Failed to delete milestone.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
            Our Journey Timeline
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage company milestones shown in the &ldquo;Our Journey – How We Grew&rdquo; timeline on the About Us page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary"
        >
          <Plus className="h-4 w-4 shrink-0" />
          Add Milestone
        </button>
      </div>

      {loading ? (
        <div className="h-56 animate-pulse rounded-2xl border border-surface-border bg-white" />
      ) : milestones.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {milestones.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-card ${
                item.isUpcoming
                  ? "border-amber-400/70"
                  : "border-surface-border"
              }`}
            >
              <div className="relative aspect-[16/9] bg-brand-tint">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-brand-primary">
                    <Clock className="h-10 w-10" />
                  </div>
                )}
                <span className="absolute left-3 top-3 rounded-full bg-brand-dark/90 px-3 py-1 text-xs font-extrabold text-white">
                  {item.year} • Order: {item.displayOrder}
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleUpcoming(item)}
                  className={`absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm ${
                    item.isUpcoming
                      ? "bg-amber-300 text-amber-950"
                      : "bg-white/95 text-brand-dark"
                  }`}
                >
                  {item.isUpcoming ? (
                    <>
                      <CalendarClock className="h-3 w-3" />
                      Upcoming
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3 w-3 text-brand-primary" />
                      Completed
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    {item.milestoneLabel ? (
                      <span className="block truncate text-xs font-bold text-brand-primary">
                        {item.milestoneLabel}
                      </span>
                    ) : null}
                    <h2 className="mt-0.5 line-clamp-2 font-heading text-base font-bold text-brand-dark">
                      {item.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(item)}
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      item.status === "Active"
                        ? "bg-brand-light text-brand-dark"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.status}
                  </button>
                </div>

                {item.location ? (
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand-forest">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </p>
                ) : null}

                <p className="mt-2 flex-1 text-sm text-ink-secondary line-clamp-3">
                  {item.description}
                </p>

                <div className="mt-4 flex justify-end gap-2 border-t border-surface-border pt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-surface-border px-3 py-1.5 text-xs font-semibold text-brand-dark hover:bg-brand-tint"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-brand-primary/40 bg-white p-12 text-center">
          <Clock className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Journey Milestones Found
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Add company milestones to display on the &ldquo;Our Journey – How We Grew&rdquo; timeline.
          </p>
        </div>
      )}

      {/* Modal */}
      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-surface-border bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-surface-border bg-white px-6 py-4">
              <h2 className="font-heading text-xl font-bold text-brand-dark">
                {editingId ? "Edit Journey Milestone" : "Add Journey Milestone"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-ink-secondary hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Year *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="2024"
                    value={form.year}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, year: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm font-bold"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-brand-dark">
                    Milestone Badge / Subtitle
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2024 – First International Machine Export"
                    value={form.milestoneLabel}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        milestoneLabel: e.target.value,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark">
                  Milestone Title *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark">
                  Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Location / Context Tag
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Indonesia or Kobeigane"
                    value={form.location}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, location: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Visual Presentation Style
                  </label>
                  <select
                    value={form.visualType}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        visualType: e.target.value as JourneyVisualType,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm"
                  >
                    <option value="machinery">Machinery Photograph</option>
                    <option value="installation">Installation / Workshop</option>
                    <option value="export-first">International Export Card</option>
                    <option value="export-second">
                      Export Photo + World Map Route
                    </option>
                    <option value="digital">
                      Website Desktop &amp; Mobile Mockup
                    </option>
                    <option value="anniversary">
                      10-Year Anniversary Green &amp; Gold
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as JourneyStatus,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.displayOrder}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        displayOrder: Number(e.target.value) || 0,
                      }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-dark">
                    <input
                      type="checkbox"
                      checked={form.isUpcoming}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          isUpcoming: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-surface-border text-brand-primary focus:ring-brand-primary"
                    />
                    Upcoming Milestone
                  </label>
                </div>
              </div>

              <div className="space-y-2.5 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
                <label className="block text-sm font-semibold text-brand-dark">
                  Milestone Photograph
                </label>
                <ImageUploader
                  folder="journey"
                  label="Upload Milestone Photo"
                  value={form.image}
                  onUploaded={({ url, storagePath }) =>
                    setForm((prev) => ({
                      ...prev,
                      image: url,
                      imagePath: storagePath,
                    }))
                  }
                />
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, image: e.target.value }))
                  }
                  placeholder="Image URL"
                  className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-xs"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-surface-border pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-surface-border px-4 py-2 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-secondary disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {editingId ? "Update Milestone" : "Create Milestone"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Milestone"
        description={`Are you sure you want to delete "${deleteTarget?.year} – ${deleteTarget?.title}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
