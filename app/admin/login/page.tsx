"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { ArrowLeft, KeyRound, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from "@/lib/firebase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [resetSending, setResetSending] = useState(false);

  const firebaseReady = isFirebaseClientConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    const auth = getFirebaseClientAuth();
    if (!auth) {
      toast.error(
        "Firebase Client configuration is missing. Check .env.local variables."
      );
      return;
    }

    setLoading(true);
    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
      const idToken = await credential.user.getIdToken();

      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Administrator verification failed.");
        return;
      }

      toast.success("Welcome back to Mithuru Engineers Admin.");
      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      const msg =
        err instanceof Error && err.message.includes("invalid-credential")
          ? "Invalid email or password."
          : "Sign in failed. Verify your credentials and Firebase setup.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Enter your admin email address first.");
      return;
    }

    const auth = getFirebaseClientAuth();
    if (!auth) {
      toast.error("Firebase Client configuration is missing.");
      return;
    }

    setResetSending(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      toast.success(
        "If this email is registered, a password reset link has been sent."
      );
      setResetMode(false);
    } catch {
      toast.error("Could not send password reset email. Check the address.");
    } finally {
      setResetSending(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-brand-tint px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-dark hover:text-brand-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Public Website
        </Link>

        <div className="overflow-hidden rounded-2xl border border-brand-light bg-white shadow-soft">
          <div className="bg-brand-dark px-6 py-7 text-white sm:px-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-heading text-2xl font-extrabold">
              Mithuru Engineers Admin
            </h1>
            <p className="mt-1 text-sm text-brand-light/90">
              Authorized Administrator Portal
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {!firebaseReady ? (
              <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                Firebase environment variables are not configured yet in{" "}
                <code className="font-mono font-bold">.env.local</code>. Add your
                Firebase credentials and run{" "}
                <code className="font-mono font-bold">npm run create-admin</code>{" "}
                to enable sign-in.
              </div>
            ) : null}

            {!resetMode ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-sm font-semibold text-brand-dark"
                  >
                    Admin Email
                  </label>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary" />
                    <input
                      id="admin-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@mithuruengineers.lk"
                      className="w-full rounded-xl border border-surface-border py-2.5 pl-10 pr-4 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-sm font-semibold text-brand-dark"
                  >
                    Password
                  </label>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary" />
                    <input
                      id="admin-password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-surface-border py-2.5 pl-10 pr-4 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => setResetMode(true)}
                    className="text-xs font-semibold text-brand-primary hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-secondary disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying Access...
                    </>
                  ) : (
                    "Sign In to Dashboard"
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handlePasswordReset} className="space-y-5">
                <p className="text-sm text-ink-secondary">
                  Enter your administrator email address and we will send a password reset link via Firebase Authentication.
                </p>
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-sm font-semibold text-brand-dark"
                  >
                    Admin Email
                  </label>
                  <input
                    id="reset-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@mithuruengineers.lk"
                    className="mt-1.5 w-full rounded-xl border border-surface-border px-4 py-2.5 text-sm text-ink-main focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={resetSending}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary disabled:opacity-60"
                  >
                    {resetSending ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <KeyRound className="h-4 w-4" />
                    )}
                    Send Reset Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetMode(false)}
                    className="rounded-xl border border-surface-border px-4 py-2.5 text-sm font-semibold text-ink-main hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
