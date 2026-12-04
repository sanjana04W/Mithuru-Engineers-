"use client";

import { useEffect, useState } from "react";
import { Edit2, Loader2, Plus, Trash2, Wrench, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { slugify } from "@/lib/utils/cn";
import type { ServiceItem, ServiceStatus } from "@/types";

interface ServiceFormState {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  imagePath: string;
  highlights: string[];
  status: ServiceStatus;
  displayOrder: number;
}

const EMPTY_SERVICE: ServiceFormState = {
  title: "",
  slug: "",
  category: "Engineering Services",
  shortDescription: "",
  description: "",
  image: "/images/machinery/5.%20Hydraulic%20Pressing%20Machine.webp",
  imagePath: "",
  highlights: [],
  status: "Active",
  displayOrder: 0,
};

export function AdminServicesClient() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceFormState>(EMPTY_SERVICE);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadServices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/services", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load services.");
      setServices(data.services || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadServices();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_SERVICE, displayOrder: services.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (service: ServiceItem) => {
    setEditingId(service.id);
    setForm({
      title: service.title,
      slug: service.slug,
      category: service.category,
      shortDescription: service.shortDescription,
      description: service.description,
      image: service.image,
      imagePath: service.imagePath || "",
      highlights: service.highlights || [],
      status: service.status,
      displayOrder: service.displayOrder ?? 0,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        highlights: form.highlights.map((h) => h.trim()).filter(Boolean),
      };
      const url = editingId
        ? `/api/admin/services/${editingId}`
        : "/api/admin/services";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed.");

      toast.success(
        editingId ? "Service updated successfully." : "Service added successfully."
      );
      setModalOpen(false);
      await loadServices();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (service: ServiceItem) => {
    const nextStatus: ServiceStatus =
      service.status === "Active" ? "Inactive" : "Active";
    try {
      const res = await fetch(`/api/admin/services/${service.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error("Failed");
      setServices((prev) =>
        prev.map((s) => (s.id === service.id ? { ...s, status: nextStatus } : s))
      );
      toast.success(`Service marked ${nextStatus}.`);
    } catch {
      toast.error("Failed to update status.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/services/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed.");
      toast.success("Service deleted.");
      setDeleteTarget(null);
      await loadServices();
    } catch {
      toast.error("Failed to delete service.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
            Services Management
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage engineering, machinery repair, and hydraulic services shown on the website.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {loading ? (
        <div className="h-56 animate-pulse rounded-2xl border border-surface-border bg-white" />
      ) : services.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card"
            >
              <div className="relative h-44 bg-brand-tint">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-brand-dark/90 px-3 py-1 text-xs font-semibold text-white">
                  Order: {service.displayOrder}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                      {service.category}
                    </span>
                    <h2 className="mt-0.5 font-heading text-lg font-bold text-brand-dark">
                      {service.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(service)}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      service.status === "Active"
                        ? "bg-brand-light text-brand-dark"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {service.status}
                  </button>
                </div>
                <p className="mt-2 flex-1 text-sm text-ink-secondary line-clamp-3">
                  {service.shortDescription}
                </p>
                <div className="mt-4 flex justify-end gap-2 border-t border-surface-border pt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(service)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-surface-border px-3 py-1.5 text-xs font-semibold text-brand-dark hover:bg-brand-tint"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(service)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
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
          <Wrench className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Services Added Yet
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Add engineering and hydraulic services to display on your website.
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
                {editingId ? "Edit Service" : "Add Engineering Service"}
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: val,
                        slug: editingId ? prev.slug : slugify(val),
                      }));
                    }}
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as ServiceStatus,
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
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, shortDescription: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark">
                  Full Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                />
              </div>

              <div className="rounded-xl border border-surface-border bg-brand-tint/40 p-4 space-y-2.5">
                <label className="block text-sm font-semibold text-brand-dark">
                  Service Image *
                </label>
                <ImageUploader
                  folder="services"
                  label="Upload Service Image"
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
                  className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-xs"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-brand-dark">
                    Service Highlights
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        highlights: [...prev.highlights, ""],
                      }))
                    }
                    className="text-xs font-semibold text-brand-primary hover:underline"
                  >
                    + Add Highlight
                  </button>
                </div>
                {form.highlights.map((item, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => {
                        const copy = [...form.highlights];
                        copy[idx] = e.target.value;
                        setForm((prev) => ({ ...prev, highlights: copy }));
                      }}
                      className="flex-1 rounded-xl border border-surface-border px-3 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          highlights: prev.highlights.filter((_, i) => i !== idx),
                        }))
                      }
                      className="rounded-lg border px-2 text-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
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
                  {editingId ? "Update Service" : "Create Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Service"
        description={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
