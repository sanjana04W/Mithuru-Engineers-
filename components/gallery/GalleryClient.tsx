"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, X, ZoomIn } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/constants/defaults";
import type { GalleryItem } from "@/types";

interface GalleryClientProps {
  items: GalleryItem[];
}

export function GalleryClient({ items }: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["All", ...GALLERY_CATEGORIES];

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [items]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const activeItem =
    lightboxIndex !== null && filtered[lightboxIndex]
      ? filtered[lightboxIndex]
      : null;

  const showPrev = useCallback(() => {
    if (lightboxIndex === null || filtered.length === 0) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const showNext = useCallback(() => {
    if (lightboxIndex === null || filtered.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, showPrev, showNext]);

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-surface-border bg-white p-4 shadow-card">
        {categories.map((category) => {
          const active = selectedCategory === category;
          const count = categoryCounts[category] ?? 0;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                active
                  ? "bg-brand-primary text-white shadow-sm"
                  : "border border-surface-border bg-brand-tint/60 text-brand-dark hover:bg-brand-light"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white text-left shadow-card transition-all hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-tint">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-brand-dark/0 transition-colors group-hover:bg-brand-dark/30">
                  <span className="flex h-10 w-10 scale-90 items-center justify-center rounded-full bg-white text-brand-dark opacity-0 shadow-lg transition-all group-hover:scale-100 group-hover:opacity-100 sm:h-11 sm:w-11">
                    <ZoomIn className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </div>
                <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-brand-dark/90 px-2 py-0.5 text-[10px] font-semibold text-white sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
                  {item.category}
                </span>
              </div>
              <div className="p-2.5 sm:p-4">
                <h3 className="line-clamp-2 font-heading text-xs font-bold leading-snug text-brand-dark sm:text-base">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-1 hidden line-clamp-2 text-xs text-ink-secondary sm:block">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-brand-primary/40 bg-white p-12 text-center">
          <ImageIcon className="mx-auto h-10 w-10 text-brand-primary" />
          <h3 className="mt-3 font-heading text-lg font-bold text-brand-dark">
            No Images in This Category
          </h3>
          <p className="mt-1 text-sm text-ink-secondary">
            Gallery photographs uploaded from the Admin Panel will appear here automatically.
          </p>
        </div>
      )}

      {/* Lightbox Modal */}
      {activeItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            aria-label="Close image preview"
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 ? (
            <>
              <button
                type="button"
                onClick={showPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={showNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          ) : null}

          <div className="w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex max-h-[70vh] items-center justify-center bg-brand-tint">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="border-t border-surface-border bg-white p-5">
              <span className="inline-block rounded-full bg-brand-light px-3 py-0.5 text-xs font-bold text-brand-dark">
                {activeItem.category}
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-brand-dark">
                {activeItem.title}
              </h3>
              {activeItem.description ? (
                <p className="mt-1 text-sm text-ink-secondary">
                  {activeItem.description}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
