"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  Wrench,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { AdminNotificationsBell } from "@/components/admin/AdminNotificationsBell";
import { CompanyLogo } from "@/components/layout/CompanyLogo";
import { getFirebaseClientAuth } from "@/lib/firebase/client";
import type { AdminUser } from "@/types";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/journey", label: "Our Journey", icon: Clock },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/quotations", label: "Quotations", icon: FileSpreadsheet },
  { href: "/admin/content", label: "Website Content", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

interface AdminShellProps {
  admin: AdminUser;
  companyName: string;
  logoUrl: string | null;
  children: React.ReactNode;
}

export function AdminShell({
  admin,
  companyName,
  logoUrl,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      const auth = getFirebaseClientAuth();
      if (auth) {
        await signOut(auth).catch(() => undefined);
      }
      await fetch("/api/auth/session", { method: "DELETE" });
      toast.success("Signed out successfully.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Error signing out.");
    } finally {
      setLoggingOut(false);
    }
  };

  const renderNavLinks = (isCollapsed: boolean) => (
    <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Admin sidebar navigation">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        const active = pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={true}
            onClick={() => setMobileOpen(false)}
            title={isCollapsed ? item.label : undefined}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-brand-primary text-white shadow-sm"
                : "text-brand-light/90 hover:bg-brand-forest hover:text-white"
            } ${isCollapsed ? "justify-center px-2" : ""}`}
          >
            <Icon className="h-5 w-5 shrink-0" />
            {!isCollapsed ? <span>{item.label}</span> : null}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-ink-main">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden flex-col bg-brand-dark text-white transition-all duration-200 lg:flex ${
          collapsed ? "w-20" : "w-68"
        }`}
      >
        <div className="flex h-18 items-center justify-between border-b border-white/10 px-4 py-4">
          {!collapsed ? (
            <CompanyLogo
              logoUrl={logoUrl}
              companyName={companyName}
              tagline="Admin CMS"
              href="/admin/dashboard"
              variant="dark"
            />
          ) : (
            <Link
              href="/admin/dashboard"
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white font-heading text-lg font-extrabold text-brand-dark"
            >
              M
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-lg p-1.5 text-brand-light hover:bg-brand-forest"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        {renderNavLinks(collapsed)}

        {/* Admin Profile & Logout */}
        <div className="border-t border-white/10 p-3 space-y-2">
          {!collapsed ? (
            <div className="rounded-xl bg-brand-forest/70 px-3.5 py-2.5">
              <p className="truncate text-sm font-semibold text-white">
                {admin.name}
              </p>
              <p className="truncate text-xs text-brand-light/80">
                {admin.email}
              </p>
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-light transition-colors hover:bg-red-600/90 hover:text-white ${
              collapsed ? "justify-center px-2" : ""
            }`}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!collapsed ? <span>{loggingOut ? "Signing out..." : "Logout"}</span> : null}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex w-72 max-w-[85vw] flex-col bg-brand-dark text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
              <CompanyLogo
                logoUrl={logoUrl}
                companyName={companyName}
                tagline="Admin CMS"
                href="/admin/dashboard"
                variant="dark"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-brand-light hover:bg-brand-forest"
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderNavLinks(false)}
            <div className="border-t border-white/10 p-3 space-y-2">
              <div className="rounded-xl bg-brand-forest/70 px-3.5 py-2.5">
                <p className="truncate text-sm font-semibold text-white">
                  {admin.name}
                </p>
                <p className="truncate text-xs text-brand-light/80">
                  {admin.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brand-light hover:bg-red-600/90 hover:text-white"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-surface-border bg-white px-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="shrink-0 rounded-lg border border-surface-border p-2 text-brand-dark hover:bg-brand-tint lg:hidden"
              aria-label="Open admin navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="truncate font-heading text-sm font-bold text-brand-dark sm:text-base">
              <span className="sm:hidden">Admin Portal</span>
              <span className="hidden sm:inline">
                {companyName} Management Portal
              </span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <AdminNotificationsBell />
            <Link
              href="/"
              target="_blank"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-brand-primary/30 bg-brand-tint px-3 py-1.5 text-xs font-semibold text-brand-dark hover:bg-brand-light"
            >
              <span className="sm:hidden">View Site</span>
              <span className="hidden sm:inline">View Public Site</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
