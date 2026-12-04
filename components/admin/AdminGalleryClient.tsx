"use client";

import { useEffect, useState } from "react";
import { Edit2, Image as ImageIcon, Loader2, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { GALLERY_CATEGORIES } from "@/lib/constants/defaults";
import {
  getCachedAdminData,
  setCachedAdminData,
} from "@/lib/utils/admin-client-cache";
import type { GalleryCategory, GalleryItem, GalleryStatus } from "@/types";

export function AdminGalleryClient() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Single Edit / Add Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<GalleryCategory>("Machinery");
  const [imageUrl, setImageUrl] = useState("");
  const [storagePath, setStoragePath] = useState("");
  const [status, setStatus] = useState<GalleryStatus>("Active");
  const [displayOrder, setDisplayOrder] = useState(0);
  const [saving, setSaving] = useState(false);

  // Multi-upload quick bar
  const [batchCategory, setBatchCategory] = useState<GalleryCategory>("Machinery");

  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadGallery = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/gallery", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch gallery.");
      setItems(data.items || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load gallery.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadGallery();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setCategory("Machinery");
    setImageUrl("");
    setStoragePath("");
    setStatus("Active");
    setDisplayOrder(items.length + 1);
    setModalOpen(true);
  };

  const openEdit = (item: GalleryItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setCategory(item.category);
    setImageUrl(item.imageUrl);
    setStoragePath(item.storagePath);
    setStatus(item.status);
    setDisplayOrder(item.displayOrder ?? 0);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      toast.error("Please upload an image or provide an image URL.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title,
        description,
        category,
        imageUrl,
        storagePath,
        status,
        displayOrder,
      };
      const url = editingId
        ? `/api/admin/gallery/${editingId}`
        : "/api/admin/gallery";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
        editingId ? "Gallery image updated." : "Gallery image added."
      );
      setModalOpen(false);
      await loadGallery();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save image.");
    } finally {
      setSaving(false);
    }
  };

  const handleBatchUpload = async (
    results: Array<{ url: string; storagePath: string; fileName: string }>
  ) => {
    try {
      for (let i = 0; i < results.length; i += 1) {
        const resObj = results[i]!;
        const cleanTitle = resObj.fileName
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]+/g, " ")
          .trim();

        await fetch("/api/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: cleanTitle || "Workshop Image",
            description: "",
            imageUrl: resObj.url,
            storagePath: resObj.storagePath,
            category: batchCategory,
            status: "Active",
            displayOrder: items.length + i + 1,
          }),
        });
      }
      toast.success("All uploaded images added to gallery.");
      await loadGallery();
    } catch {
      toast.error("Some images could not be saved to Firestore.");
    }
  };

  const handleToggleStatus = async (item: GalleryItem) => {
    const nextStatus: GalleryStatus =
      item.status === "Active" ? "Inactive" : "Active";
    try {
      const res = await fetch(`/api/admin/gallery/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error("Failed");
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: nextStatus } : i))
      );
      toast.success(`Image marked ${nextStatus}.`);
    } catch {
      toast.error("Failed to update status.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/gallery/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed.");
      toast.success("Gallery image and storage file deleted.");
      setDeleteTarget(null);
      await loadGallery();
    } catch {
      toast.error("Failed to delete gallery image.");
    } finally {
      setDeleting(false);
    }
  };

  const filtered =
    categoryFilter === "All"
      ? items
      : items.filter((i) => i.category === categoryFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
            Gallery Management
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Upload, organize, and manage workshop and machinery photos via Firebase Storage.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary"
        >
          <Plus className="h-4 w-4 shrink-0" />
          Add Single Image
        </button>
      </div>

      {/* Multi-Image Quick Uploader */}
      <div className="rounded-2xl border border-brand-light bg-brand-tint/60 p-4 shadow-card sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-base font-bold text-brand-dark">
              Bulk Upload Gallery Images
            </h2>
            <p className="text-xs text-ink-secondary">
              Select a category and upload multiple JPEG, PNG, or WebP images (max 5 MB each).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={batchCategory}
              onChange={(e) =>
                setBatchCategory(e.target.value as GalleryCategory)
              }
              className="rounded-xl border border-surface-border bg-white px-3 py-2 text-xs font-semibold text-brand-dark"
            >
              {GALLERY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ImageUploader
              folder="gallery"
              label="Upload Multiple Images"
              multiple
              onUploaded={() => undefined}
              onMultipleUploaded={handleBatchUpload}
            />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {["All", ...GALLERY_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              categoryFilter === cat
                ? "bg-brand-primary text-white"
                : "border border-surface-border bg-white text-brand-dark hover:bg-brand-tint"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="h-56 animate-pulse rounded-2xl border border-surface-border bg-white" />
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card"
            >
              <div className="relative aspect-[4/3] bg-brand-tint">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-2 top-2 max-w-[58%] truncate rounded-full bg-brand-dark/90 px-2 py-0.5 text-[10px] font-semibold text-white sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:text-[11px]">
                  {item.category}
                </span>
                <button
                  type="button"
                  onClick={() => handleToggleStatus(item)}
                  className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold sm:right-2.5 sm:top-2.5 sm:px-2.5 sm:text-[11px] ${
                    item.status === "Active"
                      ? "bg-brand-light text-brand-dark"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {item.status}
                </button>
              </div>
              <div className="flex flex-1 flex-col p-2.5 sm:p-4">
                <h3 className="line-clamp-2 font-heading text-xs font-bold leading-snug text-brand-dark sm:text-sm">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-1 hidden line-clamp-2 flex-1 text-xs text-ink-secondary sm:block">
                    {item.description}
                  </p>
                ) : (
                  <div className="flex-1" />
                )}
                <div className="mt-2.5 flex items-center justify-between border-t border-surface-border pt-2 text-[11px] text-ink-secondary sm:mt-3 sm:pt-2.5 sm:text-xs">
                  <span className="whitespace-nowrap">Order: {item.displayOrder}</span>
                  <div className="flex gap-1 sm:gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="rounded-lg border p-1 text-brand-dark hover:bg-brand-tint sm:p-1.5"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="rounded-lg border border-red-200 p-1 text-red-600 hover:bg-red-50 sm:p-1.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-brand-primary/40 bg-white p-12 text-center">
          <ImageIcon className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Gallery Images Found
          </h2>
        </div>
      )}

      {/* Single Add/Edit Modal */}
      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-surface-border bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-surface-border px-6 py-4">
              <h2 className="font-heading text-lg font-bold text-brand-dark">
                {editingId ? "Edit Gallery Image" : "Add Gallery Image"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-ink-secondary hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 p-6">
              <div>
                <label className="block text-sm font-semibold text-brand-dark">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-brand-dark">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as GalleryCategory)
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
                  >
                    {GALLERY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={displayOrder}
                    onChange={(e) =>
                      setDisplayOrder(Number(e.target.value) || 0)
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-brand-dark">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as GalleryStatus)}
                  className="mt-1 w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-sm"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="rounded-xl border border-surface-border bg-brand-tint/40 p-4 space-y-2.5">
                <label className="block text-sm font-semibold text-brand-dark">
                  Image File *
                </label>
                <ImageUploader
                  folder="gallery"
                  label="Upload Image"
                  value={imageUrl}
                  onUploaded={({ url, storagePath: sp }) => {
                    setImageUrl(url);
                    setStoragePath(sp);
                  }}
                />
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Or paste image URL"
                  className="w-full rounded-xl border border-surface-border bg-white px-3 py-2 text-xs"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border px-4 py-2 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-secondary disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {editingId ? "Update Image" : "Save Image"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Gallery Image"
        description={`Delete "${deleteTarget?.title}"? Its associated Firebase Storage file will also be removed safely.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
