"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertCircle,
  ArrowRight,
  Clock,
  FileSpreadsheet,
  Image as ImageIcon,
  Inbox,
  MessageSquare,
  Package,
  Plus,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { formatDate } from "@/lib/utils/cn";
import {
  getCachedAdminData,
  setCachedAdminData,
} from "@/lib/utils/admin-client-cache";
import type { DashboardStats, Inquiry, Product, Quotation } from "@/types";

interface DashboardResponse {
  stats: DashboardStats;
  inquiryStatusCounts: Array<{ status: string; count: number }>;
  monthlyData: Array<{ month: string; inquiries: number; quotations: number }>;
  recentInquiries: Inquiry[];
  recentQuotations: Quotation[];
  recentProducts: Product[];
}

export function AdminDashboardClient() {
  const [data, setData] = useState<DashboardResponse | null>(() =>
    getCachedAdminData<DashboardResponse>("dashboard")
  );
  const [loading, setLoading] = useState(() => !getCachedAdminData("dashboard"));
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = async () => {
    const hasCached = Boolean(getCachedAdminData("dashboard"));
    if (!hasCached) setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/dashboard", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to load dashboard data.");
      }
      setData(json);
      setCachedAdminData("dashboard", json);
    } catch (err) {
      if (!hasCached) {
        setError(err instanceof Error ? err.message : "Failed to load dashboard.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl border border-surface-border bg-white p-5"
            />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="h-80 animate-pulse rounded-2xl border border-surface-border bg-white" />
          <div className="h-80 animate-pulse rounded-2xl border border-surface-border bg-white" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-red-600" />
        <h2 className="mt-2 font-heading text-lg font-bold text-red-900">
          Unable to Load Dashboard
        </h2>
        <p className="mt-1 text-sm text-red-700">{error}</p>
        <button
          type="button"
          onClick={loadDashboard}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Products",
      value: data.stats.totalProducts,
      icon: Package,
      href: "/admin/products",
    },
    {
      label: "Active Products",
      value: data.stats.activeProducts,
      icon: Package,
      href: "/admin/products",
    },
    {
      label: "Total Services",
      value: data.stats.totalServices,
      icon: Wrench,
      href: "/admin/services",
    },
    {
      label: "Gallery Images",
      value: data.stats.totalGalleryImages,
      icon: ImageIcon,
      href: "/admin/gallery",
    },
    {
      label: "Total Inquiries",
      value: data.stats.totalInquiries,
      icon: MessageSquare,
      href: "/admin/inquiries",
    },
    {
      label: "New Inquiries",
      value: data.stats.newInquiries,
      icon: Inbox,
      href: "/admin/inquiries",
    },
    {
      label: "Pending Inquiries",
      value: data.stats.pendingInquiries,
      icon: Clock,
      href: "/admin/inquiries",
    },
    {
      label: "Quotation Requests",
      value: data.stats.totalQuotations,
      icon: FileSpreadsheet,
      href: "/admin/quotations",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header + Quick Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-brand-dark sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Live metrics from Cloud Firestore across products, services, inquiries, and quotations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-secondary sm:px-4"
          >
            <Plus className="h-4 w-4 shrink-0" />
            Add Product
          </Link>
          <Link
            href="/admin/gallery"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-brand-primary/30 bg-brand-tint px-3.5 py-2 text-xs font-semibold text-brand-dark hover:bg-brand-light sm:px-4"
          >
            <Plus className="h-4 w-4 shrink-0" />
            Upload Gallery
          </Link>
          <Link
            href="/admin/content"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-surface-border bg-white px-3.5 py-2 text-xs font-semibold text-brand-dark hover:bg-brand-tint sm:px-4"
          >
            Edit Website Content
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-brand-light bg-brand-tint/60 p-4 shadow-card transition-all hover:border-brand-primary/40 hover:bg-white hover:shadow-soft sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-ink-secondary sm:text-xs">
                  {card.label}
                </span>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand-dark transition-colors group-hover:bg-brand-primary group-hover:text-white sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2.5 font-heading text-2xl font-extrabold text-brand-dark sm:mt-3 sm:text-3xl">
                {card.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Monthly Inquiries & Quotations (Last 6 Months)
          </h2>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#64748B" }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="inquiries"
                  name="Inquiries"
                  fill="#16A34A"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="quotations"
                  name="Quotations"
                  fill="#14532D"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Inquiry Status Overview
          </h2>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.inquiryStatusCounts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: "#64748B" }} />
                <YAxis
                  type="category"
                  dataKey="status"
                  width={95}
                  tick={{ fontSize: 12, fill: "#1F2937" }}
                />
                <Tooltip />
                <Bar
                  dataKey="count"
                  name="Count"
                  fill="#15803D"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Lists */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent Inquiries */}
        <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-brand-dark">
              Recent Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {data.recentInquiries.length > 0 ? (
            <ul className="mt-4 divide-y divide-surface-border">
              {data.recentInquiries.map((item) => (
                <li key={item.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-ink-main">
                      {item.customerName}
                    </span>
                    <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold text-brand-dark">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-ink-secondary">
                    {item.subject}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-secondary">
                    {formatDate(item.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-center text-xs text-ink-secondary">
              No inquiries received yet.
            </p>
          )}
        </div>

        {/* Recent Quotations */}
        <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-brand-dark">
              Recent Quotations
            </h2>
            <Link
              href="/admin/quotations"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {data.recentQuotations.length > 0 ? (
            <ul className="mt-4 divide-y divide-surface-border">
              {data.recentQuotations.map((item) => (
                <li key={item.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-ink-main">
                      {item.customerName}
                    </span>
                    <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold text-brand-dark">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-ink-secondary">
                    {item.productName} (Qty: {item.quantity})
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-secondary">
                    {formatDate(item.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-center text-xs text-ink-secondary">
              No quotation requests received yet.
            </p>
          )}
        </div>

        {/* Recently Added Products */}
        <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-brand-dark">
              Recently Added Products
            </h2>
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
            >
              Manage <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {data.recentProducts.length > 0 ? (
            <ul className="mt-4 divide-y divide-surface-border">
              {data.recentProducts.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <img
                    src={item.mainImage}
                    alt={item.name}
                    className="h-11 w-14 shrink-0 rounded-lg border border-surface-border object-cover bg-brand-tint"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink-main">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-ink-secondary">
                      {item.category}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      item.status === "Active"
                        ? "bg-brand-light text-brand-dark"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-center text-xs text-ink-secondary">
              No products added yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
