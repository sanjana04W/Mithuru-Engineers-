"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Edit2,
  Loader2,
  Package,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { PRODUCT_CATEGORIES } from "@/lib/constants/defaults";
import { slugify } from "@/lib/utils/cn";
import {
  getCachedAdminData,
  setCachedAdminData,
} from "@/lib/utils/admin-client-cache";
import type { Product, ProductCategory, ProductStatus } from "@/types";

interface ProductFormState {
  name: string;
  slug: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  mainImage: string;
  mainImagePath: string;
  images: string[];
  imagePaths: string[];
  specifications: Array<{ label: string; value: string }>;
  features: string[];
  status: ProductStatus;
  featured: boolean;
}

const EMPTY_FORM: ProductFormState = {
  name: "",
  slug: "",
  category: "Grow Bag Machines",
  shortDescription: "",
  description: "",
  mainImage: "/images/machinery/1.%20Grow%20Bag%20Manufacturing%20Machine.webp",
  mainImagePath: "",
  images: [],
  imagePaths: [],
  specifications: [],
  features: [],
  status: "Active",
  featured: false,
};

export function AdminProductsClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch products.");
      setProducts(data.products || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProducts();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        categoryFilter === "All" || p.category === categoryFilter;
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [products, search, categoryFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      slug: product.slug,
      category: product.category,
      shortDescription: product.shortDescription,
      description: product.description,
      mainImage: product.mainImage,
      mainImagePath: product.mainImagePath || "",
      images: product.images || [],
      imagePaths: product.imagePaths || [],
      specifications: product.specifications || [],
      features: product.features || [],
      status: product.status,
      featured: product.featured,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        ...form,
        specifications: form.specifications.filter(
          (s) => s.label.trim() && s.value.trim()
        ),
        features: form.features.map((f) => f.trim()).filter(Boolean),
      };

      const url = editingId
        ? `/api/admin/products/${editingId}`
        : "/api/admin/products";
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
        editingId ? "Product updated successfully." : "Product created successfully."
      );
      setModalOpen(false);
      await loadProducts();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleQuickPatch = async (
    product: Product,
    patch: Partial<Pick<Product, "status" | "featured">>
  ) => {
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error("Update failed.");
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, ...patch } : p))
      );
      toast.success("Product updated.");
    } catch {
      toast.error("Failed to update product.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed.");
      toast.success("Product deleted.");
      setDeleteTarget(null);
      await loadProducts();
    } catch {
      toast.error("Failed to delete product.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
            Product Management
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Manage coir dust and hydraulic machinery displayed on the public catalog.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-secondary"
        >
          <Plus className="h-4 w-4 shrink-0" />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-surface-border bg-white p-4 shadow-card sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-surface-border py-2 pl-10 pr-4 text-sm focus:border-brand-primary focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none"
        >
          <option value="All">All Categories</option>
          {PRODUCT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Products Mobile 2-Column Grid + Desktop Table */}
      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl border border-surface-border bg-white" />
      ) : filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-3 md:hidden">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card"
              >
                <div className="relative aspect-[4/3] bg-brand-tint">
                  <img
                    src={product.mainImage}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      handleQuickPatch(product, {
                        status:
                          product.status === "Active" ? "Inactive" : "Active",
                      })
                    }
                    className={`absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      product.status === "Active"
                        ? "bg-brand-light text-brand-dark"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {product.status}
                  </button>
                </div>
                <div className="flex flex-1 flex-col p-2.5">
                  <span className="truncate text-[10px] font-bold uppercase tracking-wider text-brand-primary">
                    {product.category}
                  </span>
                  <h2 className="mt-0.5 line-clamp-2 font-heading text-xs font-bold leading-snug text-brand-dark">
                    {product.name}
                  </h2>
                  <div className="mt-2.5 flex items-center justify-between border-t border-surface-border pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleQuickPatch(product, {
                          featured: !product.featured,
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        product.featured
                          ? "bg-amber-100 text-amber-900"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Star
                        className={`h-3 w-3 ${
                          product.featured ? "fill-amber-500 text-amber-500" : ""
                        }`}
                      />
                    </button>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        className="rounded-lg border border-surface-border p-1.5 text-brand-dark hover:bg-brand-tint"
                        title="Edit product"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(product)}
                        className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        title="Delete product"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card md:block">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-surface-border bg-brand-tint text-xs font-bold uppercase tracking-wider text-brand-dark">
                <tr>
                  <th className="px-5 py-3.5">Machine</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Featured</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-brand-tint/30">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.mainImage}
                          alt={product.name}
                          className="h-12 w-16 shrink-0 rounded-lg border border-surface-border object-cover bg-brand-tint"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-brand-dark">
                            {product.name}
                          </p>
                          <p className="truncate max-w-xs text-xs text-ink-secondary">
                            /{product.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-ink-main">
                      {product.category}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleQuickPatch(product, {
                            status:
                              product.status === "Active" ? "Inactive" : "Active",
                          })
                        }
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          product.status === "Active"
                            ? "bg-brand-light text-brand-dark"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {product.status}
                      </button>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleQuickPatch(product, {
                            featured: !product.featured,
                          })
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                          product.featured
                            ? "bg-amber-100 text-amber-900"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            product.featured ? "fill-amber-500 text-amber-500" : ""
                          }`}
                        />
                        {product.featured ? "Featured" : "Standard"}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="rounded-lg border border-surface-border p-2 text-brand-dark hover:bg-brand-tint"
                          title="Edit product"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                          title="Delete product"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-brand-primary/40 bg-white p-12 text-center">
          <Package className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Products Found
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Add your first coir or hydraulic machine to publish it to the catalog.
          </p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-surface-border bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-surface-border bg-white px-6 py-4">
              <h2 className="font-heading text-xl font-bold text-brand-dark">
                {editingId ? "Edit Machinery Product" : "Add New Machinery Product"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-ink-secondary hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-5 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        name: val,
                        slug: editingId ? prev.slug : slugify(val),
                      }));
                    }}
                    className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm font-mono focus:border-brand-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as ProductCategory,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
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
                        status: e.target.value as ProductStatus,
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-dark">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, featured: e.target.checked }))
                      }
                      className="h-4 w-4 rounded border-surface-border text-brand-primary focus:ring-brand-primary"
                    />
                    Featured on Homepage
                  </label>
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
                  className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none"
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
                  className="mt-1.5 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm focus:border-brand-primary focus:outline-none"
                />
              </div>

              {/* Main Image */}
              <div className="rounded-xl border border-surface-border bg-brand-tint/40 p-4 space-y-3">
                <label className="block text-sm font-semibold text-brand-dark">
                  Main Product Image *
                </label>
                <ImageUploader
                  folder="products"
                  label="Upload Main Image"
                  value={form.mainImage}
                  onUploaded={({ url, storagePath }) =>
                    setForm((prev) => ({
                      ...prev,
                      mainImage: url,
                      mainImagePath: storagePath,
                    }))
                  }
                />
                <input
                  type="text"
                  value={form.mainImage}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, mainImage: e.target.value }))
                  }
                  placeholder="Or enter image URL / local path"
                  className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-xs focus:border-brand-primary focus:outline-none"
                />
              </div>

              {/* Additional Images */}
              <div className="rounded-xl border border-surface-border bg-brand-tint/40 p-4 space-y-3">
                <label className="block text-sm font-semibold text-brand-dark">
                  Additional Product Images
                </label>
                <ImageUploader
                  folder="products"
                  label="Upload Additional Images"
                  multiple
                  onUploaded={() => undefined}
                  onMultipleUploaded={(results) =>
                    setForm((prev) => ({
                      ...prev,
                      images: [...prev.images, ...results.map((r) => r.url)],
                      imagePaths: [
                        ...prev.imagePaths,
                        ...results.map((r) => r.storagePath),
                      ],
                    }))
                  }
                />
                {form.images.length > 0 ? (
                  <div className="flex flex-wrap gap-3">
                    {form.images.map((img, idx) => (
                      <div key={idx} className="relative h-20 w-28 overflow-hidden rounded-lg border">
                        <img src={img} alt="" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              images: prev.images.filter((_, i) => i !== idx),
                              imagePaths: prev.imagePaths.filter((_, i) => i !== idx),
                            }))
                          }
                          className="absolute right-1 top-1 rounded-full bg-black/70 p-0.5 text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Specifications */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-brand-dark">
                    Technical Specifications (Optional)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        specifications: [
                          ...prev.specifications,
                          { label: "", value: "" },
                        ],
                      }))
                    }
                    className="text-xs font-semibold text-brand-primary hover:underline"
                  >
                    + Add Specification
                  </button>
                </div>
                {form.specifications.map((spec, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Label (e.g. Drive System)"
                      value={spec.label}
                      onChange={(e) => {
                        const copy = [...form.specifications];
                        copy[idx] = { ...copy[idx]!, label: e.target.value };
                        setForm((prev) => ({ ...prev, specifications: copy }));
                      }}
                      className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      value={spec.value}
                      onChange={(e) => {
                        const copy = [...form.specifications];
                        copy[idx] = { ...copy[idx]!, value: e.target.value };
                        setForm((prev) => ({ ...prev, specifications: copy }));
                      }}
                      className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          specifications: prev.specifications.filter(
                            (_, i) => i !== idx
                          ),
                        }))
                      }
                      className="rounded-lg border border-surface-border px-2.5 text-red-600 hover:bg-red-50"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-brand-dark">
                    Key Highlights / Features (Optional)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        features: [...prev.features, ""],
                      }))
                    }
                    className="text-xs font-semibold text-brand-primary hover:underline"
                  >
                    + Add Feature
                  </button>
                </div>
                {form.features.map((feat, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Feature highlight"
                      value={feat}
                      onChange={(e) => {
                        const copy = [...form.features];
                        copy[idx] = e.target.value;
                        setForm((prev) => ({ ...prev, features: copy }));
                      }}
                      className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          features: prev.features.filter((_, i) => i !== idx),
                        }))
                      }
                      className="rounded-lg border border-surface-border px-2.5 text-red-600 hover:bg-red-50"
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
                  className="rounded-xl border border-surface-border px-4 py-2 text-sm font-semibold text-ink-main hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-secondary disabled:opacity-60"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {editingId ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Product"
        description={`Are you sure you want to permanently delete "${deleteTarget?.name}"? This will also remove it from the public website catalog.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
