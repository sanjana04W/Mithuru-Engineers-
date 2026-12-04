"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Eye,
  Loader2,
  MessageCircle,
  MessageSquare,
  Phone,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import { INQUIRY_STATUSES } from "@/lib/constants/defaults";
import { formatDateTime } from "@/lib/utils/cn";
import {
  getCachedAdminData,
  setCachedAdminData,
} from "@/lib/utils/admin-client-cache";
import { buildTelHref, buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import type { Inquiry, InquiryStatus } from "@/types";

const STATUS_BADGE: Record<InquiryStatus, string> = {
  New: "bg-brand-light text-brand-dark",
  Contacted: "bg-blue-100 text-blue-800",
  "In Progress": "bg-amber-100 text-amber-900",
  Completed: "bg-emerald-100 text-emerald-900",
  Cancelled: "bg-gray-100 text-gray-600",
};

export function AdminInquiriesClient({
  whatsappInternational,
}: {
  whatsappInternational: string;
}) {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [editStatus, setEditStatus] = useState<InquiryStatus>("New");
  const [editNotes, setEditNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Inquiry | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/inquiries", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load inquiries.");
      setInquiries(data.inquiries || []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to load inquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadInquiries();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchStatus =
        statusFilter === "All" || item.status === statusFilter;
      const matchDate =
        !dateFilter || (item.createdAt || "").slice(0, 10) === dateFilter;
      const matchQ =
        !q ||
        item.customerName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        (item.referenceId || "").toLowerCase().includes(q);
      return matchStatus && matchDate && matchQ;
    });
  }, [inquiries, search, statusFilter, dateFilter]);

  const openDetails = (item: Inquiry) => {
    setSelected(item);
    setEditStatus(item.status);
    setEditNotes(item.adminNotes || "");
  };

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/inquiries/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          adminNotes: editNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update.");

      setInquiries((prev) =>
        prev.map((i) => (i.id === selected.id ? data.inquiry : i))
      );
      setSelected(data.inquiry);
      toast.success("Inquiry updated.");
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
      const res = await fetch(`/api/admin/inquiries/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Inquiry deleted.");
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      await loadInquiries();
    } catch {
      toast.error("Failed to delete inquiry.");
    } finally {
      setDeleting(false);
    }
  };

  const toCustomerWhatsApp = (phone: string, customerName: string, subject: string) => {
    const digits = phone.replace(/[^\d]/g, "");
    const normalized = digits.startsWith("0")
      ? `94${digits.slice(1)}`
      : digits || whatsappInternational.replace(/[^\d]/g, "");
    return `https://wa.me/${normalized}?text=${encodeURIComponent(
      `Hello ${customerName}, thank you for contacting Mithuru Engineers regarding "${subject}".`
    )}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
          Customer Inquiries
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Review, update status, record notes, and respond to inquiries from the Contact Us page.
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
            placeholder="Search by customer, subject, phone, or reference ID..."
            className="w-full rounded-xl border border-surface-border py-2 pl-10 pr-4 text-sm focus:border-brand-primary focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm"
        >
          <option value="All">All Statuses</option>
          {INQUIRY_STATUSES.map((s) => (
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
                      {item.referenceId || item.id.slice(0, 8)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      STATUS_BADGE[item.status] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-sm font-medium text-ink-main">
                  {item.subject}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {item.phone} · {formatDateTime(item.createdAt)}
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
                    href={toCustomerWhatsApp(
                      item.phone,
                      item.customerName,
                      item.subject
                    )}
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
                    aria-label="Delete inquiry"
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
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Subject</th>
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
                        {item.referenceId || item.id.slice(0, 8)}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <p className="font-medium text-ink-main">{item.phone}</p>
                      <p className="text-ink-secondary">{item.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="max-w-xs truncate font-medium text-ink-main">
                        {item.subject}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-xs text-ink-secondary">
                      {formatDateTime(item.createdAt)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          STATUS_BADGE[item.status] || "bg-gray-100 text-gray-700"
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
                          href={toCustomerWhatsApp(
                            item.phone,
                            item.customerName,
                            item.subject
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Message on WhatsApp"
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
                          title="Delete inquiry"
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
          <MessageSquare className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Inquiries Found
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
                  {selected.referenceId || selected.id}
                </span>
                <h2 className="font-heading text-lg font-bold text-brand-dark">
                  {selected.subject}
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
                  <p className="text-xs font-semibold text-ink-secondary">
                    Submitted
                  </p>
                  <p className="font-medium text-ink-main">
                    {formatDateTime(selected.createdAt)}
                  </p>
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
                    className="break-all font-medium text-ink-main hover:underline"
                  >
                    {selected.email}
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                  Customer Message
                </p>
                <p className="mt-1.5 rounded-xl border border-surface-border bg-gray-50 p-4 text-sm leading-relaxed text-ink-main whitespace-pre-line">
                  {selected.message}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={buildTelHref(selected.phone)}
                  className="inline-flex items-center gap-2 rounded-xl border border-surface-border px-4 py-2 text-xs font-semibold text-brand-dark hover:bg-brand-tint"
                >
                  <Phone className="h-3.5 w-3.5 text-brand-primary" />
                  Call Customer
                </a>
                <a
                  href={toCustomerWhatsApp(
                    selected.phone,
                    selected.customerName,
                    selected.subject
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-secondary"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Reply on WhatsApp
                </a>
                <a
                  href={buildWhatsAppUrl(
                    whatsappInternational,
                    undefined,
                    `Inquiry follow-up for ${selected.customerName} (${selected.phone}): ${selected.subject}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/30 bg-brand-tint px-4 py-2 text-xs font-semibold text-brand-dark hover:bg-brand-light"
                >
                  Open Company WhatsApp
                </a>
              </div>

              <form
                onSubmit={handleSaveDetails}
                className="space-y-4 border-t border-surface-border pt-4"
              >
                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Inquiry Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value as InquiryStatus)
                    }
                    className="mt-1 w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm"
                  >
                    {INQUIRY_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-brand-dark">
                    Internal Admin Notes
                  </label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Record call outcomes, follow-up dates, or technical notes..."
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
        title="Delete Inquiry"
        description={`Delete inquiry from "${deleteTarget?.customerName}"? This action cannot be undone.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
