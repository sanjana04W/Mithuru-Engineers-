"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { sendPasswordResetEmail } from "firebase/auth";
import { KeyRound, Loader2, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/constants/defaults";
import { getFirebaseClientAuth } from "@/lib/firebase/client";
import type { AdminUser, WebsiteSettings } from "@/types";

export function AdminSettingsClient({
  currentAdmin,
}: {
  currentAdmin: AdminUser;
}) {
  const router = useRouter();
  const [settings, setSettings] = useState<WebsiteSettings>(
    DEFAULT_WEBSITE_SETTINGS
  );
  const [loading, setLoading] = useState(true);
  const [savingCompany, setSavingCompany] = useState(false);

  const [adminName, setAdminName] = useState(currentAdmin.name);
  const [savingProfile, setSavingProfile] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/content", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.settings) {
          setSettings(data.settings);
        }
      } catch {
        toast.error("Failed to load settings.");
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  const handleSaveCompanySettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCompany(true);
    try {
      const cleanedCompany = {
        ...settings.company,
        phones: settings.company.phones.filter(
          (p) => p.name.trim() && p.number.trim()
        ),
      };
      const res = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ company: cleanedCompany }),
      });
      const data = await res.json();
      if (!res.ok) {
        const firstFieldErr = data.details
          ? Object.values(data.details).flat()[0]
          : null;
        throw new Error(
          data.error || (firstFieldErr as string) || "Failed to save settings."
        );
      }
      setSettings(data.settings);
      router.refresh();
      toast.success("Company & website settings saved.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSavingCompany(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/admin/settings/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: adminName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update profile.");
      router.refresh();
      toast.success("Admin profile updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Profile update failed.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSendPasswordReset = async () => {
    const auth = getFirebaseClientAuth();
    if (!auth) {
      toast.error("Firebase Auth is not configured.");
      return;
    }
    setSendingReset(true);
    try {
      await sendPasswordResetEmail(auth, currentAdmin.email);
      toast.success(`Password reset email sent to ${currentAdmin.email}.`);
    } catch {
      toast.error("Could not send password reset email.");
    } finally {
      setSendingReset(false);
    }
  };

  if (loading) {
    return (
      <div className="h-80 animate-pulse rounded-2xl border border-surface-border bg-white" />
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-brand-dark">
          Company & Admin Settings
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          Manage business contact information, official logo, locations, and administrator profile settings.
        </p>
      </div>

      {/* Company Settings */}
      <form
        onSubmit={handleSaveCompanySettings}
        className="space-y-6 rounded-2xl border border-surface-border bg-white p-6 shadow-card"
      >
        <div className="flex flex-col items-start gap-3 border-b border-surface-border pb-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Company Profile & Contact Preferences
          </h2>
          <button
            type="submit"
            disabled={savingCompany}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-secondary disabled:opacity-60"
          >
            {savingCompany ? (
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
            ) : (
              <Save className="h-4 w-4 shrink-0" />
            )}
            Save Company Settings
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Company Name
            </label>
            <input
              type="text"
              value={settings.company.name}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, name: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Tagline
            </label>
            <input
              type="text"
              value={settings.company.tagline}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, tagline: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-brand-dark">
              Navigation Bar Short Tagline
            </label>
            <input
              type="text"
              value={settings.company.navbarTagline}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, navbarTagline: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>

          <div className="sm:col-span-2 space-y-2 rounded-xl border border-surface-border bg-brand-tint/40 p-4">
            <label className="block text-sm font-semibold text-brand-dark">
              Official Company Logo (Preserved at Original Colors)
            </label>
            <p className="text-xs text-ink-secondary">
              Upload the official Mithuru Engineers logo PNG/WebP/JPG. It will be rendered without recoloring or distortion across the website and admin portal.
            </p>
            <ImageUploader
              folder="branding"
              label="Upload Official Logo"
              value={settings.company.logoUrl}
              onUploaded={({ url, storagePath }) =>
                setSettings((prev) => ({
                  ...prev,
                  company: {
                    ...prev.company,
                    logoUrl: url,
                    logoStoragePath: storagePath,
                  },
                }))
              }
              onClear={() =>
                setSettings((prev) => ({
                  ...prev,
                  company: {
                    ...prev.company,
                    logoUrl: "",
                    logoStoragePath: "",
                  },
                }))
              }
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Primary Business Address
            </label>
            <input
              type="text"
              value={settings.company.primaryAddress}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, primaryAddress: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Secondary / Listed Address
            </label>
            <input
              type="text"
              value={settings.company.secondaryAddress}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, secondaryAddress: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Official Email Address
            </label>
            <input
              type="email"
              value={settings.company.email}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, email: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Facebook Page URL
            </label>
            <input
              type="url"
              value={settings.company.facebookUrl}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, facebookUrl: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              WhatsApp Display Number
            </label>
            <input
              type="text"
              value={settings.company.whatsappNumber}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: { ...prev.company, whatsappNumber: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              WhatsApp International Number (+94...)
            </label>
            <input
              type="text"
              value={settings.company.whatsappInternational}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  company: {
                    ...prev.company,
                    whatsappInternational: e.target.value,
                  },
                }))
              }
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
        </div>

        {/* Contact Numbers List */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-brand-dark">
              Contact Phone Numbers
            </label>
            <button
              type="button"
              onClick={() =>
                setSettings((prev) => ({
                  ...prev,
                  company: {
                    ...prev.company,
                    phones: [
                      ...prev.company.phones,
                      { name: "", number: "" },
                    ],
                  },
                }))
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Phone Number
            </button>
          </div>

          {settings.company.phones.map((phone, idx) => (
            <div key={idx} className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                placeholder="Contact Name (e.g. Indika)"
                value={phone.name}
                onChange={(e) => {
                  const copy = [...settings.company.phones];
                  copy[idx] = { ...copy[idx]!, name: e.target.value };
                  setSettings((prev) => ({
                    ...prev,
                    company: { ...prev.company, phones: copy },
                  }));
                }}
                className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
              />
              <div className="flex flex-1 gap-2">
                <input
                  type="text"
                  placeholder="Phone Number"
                  value={phone.number}
                  onChange={(e) => {
                    const copy = [...settings.company.phones];
                    copy[idx] = { ...copy[idx]!, number: e.target.value };
                    setSettings((prev) => ({
                      ...prev,
                      company: { ...prev.company, phones: copy },
                    }));
                  }}
                  className="flex-1 rounded-xl border border-surface-border px-3 py-2 text-sm"
                />
                {settings.company.phones.length > 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        company: {
                          ...prev.company,
                          phones: prev.company.phones.filter((_, i) => i !== idx),
                        },
                      }))
                    }
                    className="rounded-lg border px-2.5 text-red-600"
                    aria-label="Remove phone number"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </form>

      {/* Admin Profile Settings */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSaveProfile}
          className="space-y-4 rounded-2xl border border-surface-border bg-white p-6 shadow-card"
        >
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Administrator Profile
          </h2>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Administrator Name
            </label>
            <input
              type="text"
              required
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-surface-border px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-dark">
              Administrator Email
            </label>
            <input
              type="email"
              disabled
              value={currentAdmin.email}
              className="mt-1 w-full rounded-xl border border-surface-border bg-gray-50 px-3.5 py-2 text-sm text-ink-secondary"
            />
          </div>
          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-dark px-4 py-2 text-sm font-semibold text-white hover:bg-brand-forest disabled:opacity-60"
          >
            {savingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Update Profile
          </button>
        </form>

        <div className="space-y-4 rounded-2xl border border-surface-border bg-white p-6 shadow-card">
          <h2 className="font-heading text-lg font-bold text-brand-dark">
            Password Management
          </h2>
          <p className="text-sm text-ink-secondary">
            Passwords are managed securely through Firebase Authentication. Send yourself a secure password reset email at any time.
          </p>
          <button
            type="button"
            onClick={handleSendPasswordReset}
            disabled={sendingReset}
            className="inline-flex items-center gap-2 rounded-xl border border-brand-primary/40 bg-brand-tint px-4 py-2.5 text-sm font-semibold text-brand-dark hover:bg-brand-light disabled:opacity-60"
          >
            {sendingReset ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4 text-brand-primary" />
            )}
            Send Password Reset Email
          </button>
        </div>
      </div>
    </div>
  );
}
