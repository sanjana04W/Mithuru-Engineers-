"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Eye,
  FileSpreadsheet,
  Loader2,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { QUOTATION_STATUSES } from "@/lib/constants/defaults";
import { formatDateTime } from "@/lib/utils/cn";
import {
  getCachedAdminData,
  setCachedAdminData,
} from "@/lib/utils/admin-client-cache";
import { buildTelHref } from "@/lib/utils/whatsapp";
import type { Quotation, QuotationStatus } from "@/types";

const QUOTE_BADGE: Record<QuotationStatus, string> = {
  New: "bg-brand-light text-brand-dark",
  Contacted: "bg-blue-100 text-blue-800",
  "Quotation in Progress": "bg-amber-100 text-amber-900",
  "Quotation Sent": "bg-purple-100 text-purple-900",
  Completed: "bg-emerald-100 text-emerald-900",
  Cancelled: "bg-gray-100 text-gray-600",
};

export function AdminQuotationsClient({
  whatsappInternational,
}: {
  whatsappInternational: string;
}) {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  const [selected, setSelected] = useState<Quotation | null>(null);
  const [editStatus, setEditStatus] = useState<QuotationStatus>("New");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Quotation | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadQuotations = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/quotations", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load quotations.");
      setQuotations(data.quotations || []);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load quotations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadQuotations();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return quotations.filter((item) => {
      const matchStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchDate =
        !dateFilter || (item.createdAt || "").slice(0, 10) === dateFilter;
      const matchQ =
        !q ||
        item.customerName.toLowerCase().includes(q) ||
        item.productName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.referenceId || "").toLowerCase().includes(q);
      return matchStatus && matchDate && matchQ;
    });
  }, [quotations, search, statusFilter, dateFilter]);

  const openDetails = (item: Quotation) => {
    setSelected(item);
    setEditStatus(item.status);
    setEditNotes(item.adminNotes || "");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/quotations/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: editStatus, adminNotes: editNotes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed.");

      setQuotations((prev) =>
        prev.map((q) => (q.id === selected.id ? data.quotation : q))
      );
      setSelected(data.quotation);
      toast.success("Quotation request updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/quotations/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed.");
      toast.success("Quotation request deleted.");
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      await loadQuotations();
    } catch {
      toast.error("Failed to delete quotation.");
    } finally {
      setDeleting(false);
    }
  };

  const toQuoteWhatsApp = (q: Quotation) => {
    const digits = q.phone.replace(/[^\d]/g, "");
    const normalized = digits.startsWith("0")
      ? `94${digits.slice(1)}`
      : digits || whatsappInternational.replace(/[^\d]/g, "");
    return `https://wa.me/${normalized}?text=${encodeURIComponent(
      `Hello ${q.customerName}, regarding your Mithuru Engineers quotation request (${q.referenceId}) for ${q.quantity}x ${q.productName}.`
    )}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
          Quotation Management
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Track machinery quotation requests, update progress statuses, and contact customers directly.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-surface-border bg-white p-4 shadow-card md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer, machine, phone, or reference ID..."
            className="w-full rounded-xl border border-surface-border py-2 pl-10 pr-4 text-sm focus:border-brand-primary focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm"
        >
          <option value="All">All Statuses</option>
          {QUOTATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="rounded-xl border border-surface-border px-3.5 py-2 text-sm"
        />
        {dateFilter || statusFilter !== "All" || search ? (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setStatusFilter("All");
              setDateFilter("");
            }}
            className="rounded-xl border px-3 py-2 text-xs font-semibold text-brand-dark hover:bg-brand-tint"
          >
            Reset
          </button>
        ) : null}
      </div>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl border border-surface-border bg-white" />
      ) : filtered.length > 0 ? (
        <>
          <div className="space-y-3 md:hidden">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-surface-border bg-white p-4 shadow-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-brand-dark">
                      {item.customerName}
                    </p>
                    <p className="font-mono text-xs text-ink-secondary">
                      {item.referenceId} · {item.phone}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      QUOTE_BADGE[item.status] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-ink-main">
                  {item.productName}{" "}
                  <span className="font-bold text-brand-dark">
                    (Qty: {item.quantity})
                  </span>
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {formatDateTime(item.createdAt)}
                </p>
                <div className="mt-3 flex items-center justify-end gap-2 border-t border-surface-border pt-3">
                  <a
                    href={buildTelHref(item.phone)}
                    className="rounded-lg border border-surface-border p-2 text-brand-dark hover:bg-brand-tint"
                    aria-label="Call customer"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                  <a
                    href={toQuoteWhatsApp(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-brand-primary/30 bg-brand-tint p-2 text-brand-primary hover:bg-brand-light"
                    aria-label="WhatsApp customer"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => openDetails(item)}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-surface-border px-3 py-1.5 text-xs font-semibold text-brand-dark hover:bg-brand-tint"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                    aria-label="Delete quotation"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card md:block">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-surface-border bg-brand-tint text-xs font-bold uppercase tracking-wider text-brand-dark">
                <tr>
                  <th className="px-5 py-3.5">Ref / Customer</th>
                  <th className="px-5 py-3.5">Requested Machine</th>
                  <th className="px-5 py-3.5">Qty</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-brand-tint/30">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-brand-dark">
                        {item.customerName}
                      </p>
                      <p className="font-mono text-xs text-ink-secondary">
                        {item.referenceId} · {item.phone}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-medium text-ink-main">
                      {item.productName}
                    </td>
                    <td className="px-5 py-4 font-bold text-brand-dark">
                      {item.quantity}
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-secondary">
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          QUOTE_BADGE[item.status] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={buildTelHref(item.phone)}
                          title="Call customer"
                          className="rounded-lg border border-surface-border p-2 text-brand-dark hover:bg-brand-tint"
                        >
                          <Phone className="h-4 w-4" />
                        </a>
                        <a
                          href={toQuoteWhatsApp(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="WhatsApp customer"
                          className="rounded-lg border border-brand-primary/30 bg-brand-tint p-2 text-brand-primary hover:bg-brand-light"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => openDetails(item)}
                          title="View & manage"
                          className="rounded-lg border border-surface-border p-2 text-brand-dark hover:bg-brand-tint"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          title="Delete quotation"
                          className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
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
          <FileSpreadsheet className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Quotation Requests Found
          </h2>
        </div>
      )}

      {/* Detail Modal */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-surface-border bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-surface-border px-6 py-4">
              <div>
                <span className="font-mono text-xs font-bold text-brand-primary">
                  {selected.referenceId}
                </span>
                <h2 className="font-heading text-lg font-bold text-brand-dark">
                  {selected.productName} (Qty: {selected.quantity})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 text-ink-secondary hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-brand-light bg-brand-tint/60 p-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-ink-secondary">
                    Customer
                  </p>
                  <p className="font-bold text-brand-dark">
                    {selected.customerName}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-secondary">Date</p>
                  <p>{formatDateTime(selected.createdAt)}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-secondary">Phone</p>
                  <a
                    href={buildTelHref(selected.phone)}
                    className="font-semibold text-brand-primary hover:underline"
                  >
                    {selected.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink-secondary">Email</p>
                  <a
                    href={`mailto:${selected.email}`}
                    className="break-all hover:underline"
                  >
                    {selected.email}
                  </a>
                </div>
              </div>

              {selected.message ? (
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                    Technical Requirements / Message
                  </p>
                  <p className="mt-1.5 rounded-xl border border-surface-border bg-gray-50 p-4 text-sm whitespace-pre-line">
                    {selected.message}
                  </p>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2">
                <a
                  href={buildTelHref(selected.phone)}
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold text-brand-dark hover:bg-brand-tint"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-primary" />
                  Call Customer
                </a>
                <a
                  href={toQuoteWhatsApp(selected)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-secondary"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Send Quote via WhatsApp
                </a>
              </div>

              <form
                onSubmit={handleSave}
                className="space-y-4 border-t border-surface-border pt-4"
              >
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Quotation Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value as QuotationStatus)
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm"
                  >
                    {QUOTATION_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Internal Notes
                  </label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Quotation amount sent, delivery timeline, follow-up notes..."
                    className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-xl border px-4 py-2 text-sm font-semibold"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-secondary disabled:opacity-60"
                  >
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Quotation Request"
        description={`Delete quotation request ${deleteTarget?.referenceId} from "${deleteTarget?.customerName}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
