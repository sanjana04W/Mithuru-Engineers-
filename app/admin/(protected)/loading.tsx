export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-8 w-56 animate-pulse rounded-xl bg-gray-200" />
        <div className="h-10 w-32 animate-pulse rounded-xl bg-brand-light" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="h-44 animate-pulse rounded-2xl border border-surface-border bg-white" />
        <div className="h-44 animate-pulse rounded-2xl border border-surface-border bg-white" />
        <div className="h-44 animate-pulse rounded-2xl border border-surface-border bg-white" />
      </div>
    </div>
  );
}
