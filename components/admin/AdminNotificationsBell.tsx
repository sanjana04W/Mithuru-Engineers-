"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Check,
  FileSpreadsheet,
  MessageSquare,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { AdminNotification } from "@/types";

function formatShortTimestamp(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const day = date.toLocaleString("en-GB", { day: "2-digit" });
  const month = date.toLocaleString("en-GB", { month: "short" });
  const time = date.toLocaleString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${day} ${month}, ${time}`;
}

export function AdminNotificationsBell() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [markingAll, setMarkingAll] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const loadNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/notifications", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.notifications)) {
        setNotifications(data.notifications);
      }
    } catch {
      // Ignore silent polling errors
    }
  }, []);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications, pathname]);

  useEffect(() => {
    const interval = setInterval(() => {
      void loadNotifications();
    }, 15_000);
    const onFocus = () => {
      void loadNotifications();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", onFocus);
    };
  }, [loadNotifications]);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const markSingleRead = async (
    item: AdminNotification,
    navigate: boolean
  ) => {
    // Remove read notification from the bar immediately
    setNotifications((prev) => prev.filter((n) => n.id !== item.id));
    if (navigate) {
      setOpen(false);
      router.push(item.href || "/admin/inquiries");
    }

    try {
      const res = await fetch(`/api/admin/notifications/${item.id}`, {
        method: "PATCH",
      });
      if (!res.ok) {
        await loadNotifications();
      }
    } catch {
      await loadNotifications();
    }
  };

  const markAllRead = async () => {
    if (notifications.length === 0) return;
    setMarkingAll(true);
    const previous = notifications;
    setNotifications([]);
    try {
      const res = await fetch("/api/admin/notifications", {
        method: "PATCH",
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("All notifications marked as read.");
    } catch {
      setNotifications(previous);
      toast.error("Could not mark notifications as read.");
    } finally {
      setMarkingAll(false);
    }
  };

  const unreadCount = notifications.length;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          const next = !open;
          setOpen(next);
          if (next) void loadNotifications();
        }}
        className="relative inline-flex items-center justify-center rounded-lg border border-surface-border bg-white p-2 text-brand-dark transition-colors hover:bg-brand-tint"
        aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
        aria-expanded={open}
      >
        <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
        {unreadCount > 0 ? (
          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-primary px-1 text-[10px] font-bold leading-none text-white shadow-sm ring-2 ring-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          className="fixed right-3 top-18 z-50 w-[calc(100vw-1.5rem)] max-w-sm overflow-hidden rounded-2xl border border-brand-light bg-white shadow-2xl sm:absolute sm:right-0 sm:top-full sm:mt-2 sm:w-96"
          role="region"
          aria-label="Notifications"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-brand-light bg-brand-tint/70 px-4 py-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 shrink-0 text-brand-primary" />
              <span className="font-heading text-sm font-extrabold text-brand-dark">
                Notifications
              </span>
              {unreadCount > 0 ? (
                <span className="rounded-full bg-brand-primary px-2 py-0.5 text-[11px] font-bold whitespace-nowrap text-white">
                  {unreadCount} new
                </span>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              {unreadCount > 0 ? (
                <button
                  type="button"
                  onClick={markAllRead}
                  disabled={markingAll}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 text-xs font-semibold text-brand-secondary transition-colors hover:bg-brand-light hover:text-brand-dark disabled:opacity-60"
                >
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  All read
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-ink-secondary hover:bg-brand-light hover:text-brand-dark"
                aria-label="Close notifications"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Unread Notification List */}
          {unreadCount > 0 ? (
            <ul className="max-h-80 divide-y divide-surface-border overflow-y-auto bg-white">
              {notifications.map((item) => (
                <li
                  key={item.id}
                  className="group relative flex items-start gap-3 border-l-[3px] border-l-brand-primary bg-white px-4 py-3 transition-colors hover:bg-brand-tint/50"
                >
                  <button
                    type="button"
                    onClick={() => void markSingleRead(item, true)}
                    className="flex min-w-0 flex-1 items-start gap-3 text-left"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-primary">
                      {item.type === "quotation" ? (
                        <FileSpreadsheet className="h-4 w-4" />
                      ) : (
                        <MessageSquare className="h-4 w-4" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-brand-dark">
                        {item.title}
                      </p>
                      <p className="truncate text-xs font-semibold text-brand-secondary">
                        {item.senderName}
                      </p>
                      {item.preview ? (
                        <p className="mt-0.5 line-clamp-1 text-xs text-ink-secondary">
                          {item.preview}
                        </p>
                      ) : null}
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                    <span className="whitespace-nowrap text-[11px] font-medium text-ink-secondary">
                      {formatShortTimestamp(item.createdAt)}
                    </span>
                    <button
                      type="button"
                      onClick={() => void markSingleRead(item, false)}
                      className="rounded-md p-1 text-ink-secondary transition-colors hover:bg-brand-light hover:text-brand-dark"
                      title="Mark as read"
                      aria-label={`Mark notification from ${item.senderName} as read`}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-6 py-8 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-tint text-brand-primary">
                <Check className="h-5 w-5" />
              </div>
              <p className="mt-2.5 text-sm font-bold text-brand-dark">
                No unread notifications
              </p>
              <p className="mt-0.5 text-xs text-ink-secondary">
                New contact messages and quotation requests will appear here.
              </p>
            </div>
          )}

          {/* Footer Links */}
          <div className="grid grid-cols-2 divide-x divide-surface-border border-t border-surface-border bg-brand-tint/40">
            <Link
              href="/admin/quotations"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-light/70"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
              View Quotations
            </Link>
            <Link
              href="/admin/inquiries"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2.5 text-xs font-semibold text-brand-dark transition-colors hover:bg-brand-light/70"
            >
              <MessageSquare className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
              View Inquiries
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
