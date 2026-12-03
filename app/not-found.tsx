import Link from "next/link";
import { ArrowLeft, Cog } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-brand-tint px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-brand-dark">
        <Cog className="h-8 w-8 text-brand-primary" />
      </div>
      <h1 className="mt-5 font-heading text-4xl font-extrabold text-brand-dark">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-ink-secondary">
        The page or machinery item you requested could not be found.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/products"
          className="rounded-xl border border-brand-dark/20 bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark hover:bg-brand-light"
        >
          View Machinery
        </Link>
      </div>
    </div>
  );
}
